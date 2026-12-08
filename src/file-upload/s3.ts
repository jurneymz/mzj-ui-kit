import type { Uploader } from './types';

export interface PresignRequest {
  /** Normalised file name (NFC). Do not use it as the object key: see docs/forms.md. */
  name: string;
  /** The exact `Content-Type` the browser will send. Sign this value. */
  contentType: string;
  size: number;
}

export interface PresignedUpload {
  /** Presigned URL (PUT) or the bucket endpoint (POST). */
  url: string;
  /** 'PUT' for a presigned URL (default), 'POST' for a presigned POST policy. */
  method?: 'PUT' | 'POST';
  /** PUT only: headers that were signed and must be sent unchanged, e.g. Content-Disposition. */
  headers?: Record<string, string>;
  /** POST only: the policy fields, in the order the server returned them. */
  fields?: Record<string, string>;
  /** Object key, passed through to the result so you can save it. */
  key?: string;
}

export interface S3UploadResult {
  key?: string;
  /** Object URL without the signature. Only reachable if the object is public. */
  url: string;
  /** Needs `ExposeHeaders: ["ETag"]` in the bucket CORS rules, otherwise undefined. */
  etag?: string;
  name: string;
  size: number;
  contentType: string;
}

export interface S3UploaderOptions {
  /** Ask your server for a presigned upload. Never sign in the browser: it would expose your AWS keys. */
  presign: (file: PresignRequest, signal: AbortSignal) => Promise<PresignedUpload>;
  /** Extra attempts after a network error or a 5xx. 4xx responses are not retried. */
  retries?: number;
}

/** Error from S3 with the reason in plain words. `code` is the S3 error code when there was one. */
export class S3UploadError extends Error {
  constructor(
    message: string,
    readonly status: number,
    readonly code?: string,
  ) {
    super(message);
    this.name = 'S3UploadError';
  }
}

const hints: Record<string, string> = {
  SignatureDoesNotMatch:
    'The request does not match what was signed. Check that the server signed the same Content-Type and headers the browser sends.',
  AccessDenied: 'S3 refused the upload. Check the bucket policy and the role that signs the URL.',
  RequestTimeTooSkewed: 'The clock of this device is too far off. Correct the time and try again.',
  EntityTooLarge: 'The file is larger than this upload allows.',
  ExpiredToken: 'The upload link expired. Try again.',
};

function explain(status: number, body: string): S3UploadError {
  const code = /<Code>([^<]+)<\/Code>/.exec(body)?.[1];
  const detail = /<Message>([^<]+)<\/Message>/.exec(body)?.[1];
  if (status === 0)
    return new S3UploadError(
      'Could not reach the storage server. Check the connection, and the bucket CORS rules if this happens every time.',
      0,
    );
  // 403 without a code from S3: the signed link itself was turned away.
  const linkRefused = status === 403 && !code;
  if (linkRefused) {
    return new S3UploadError('The upload link expired or was refused. Try again.', status);
  }
  return new S3UploadError(
    (code && hints[code]) || detail || `Upload failed (${status}).`,
    status,
    code,
  );
}

const header = (headers: Record<string, string>, name: string) =>
  Object.entries(headers).find(([key]) => key.toLowerCase() === name.toLowerCase())?.[1];

/** ETag without its quotes. Undefined when the bucket's CORS rules do not expose the header. */
function readEtag(xhr: XMLHttpRequest): string | undefined {
  let raw: string | null = null;
  try {
    raw = xhr.getResponseHeader('ETag');
  } catch {
    return undefined;
  }
  if (!raw) return undefined;
  return raw.replace(/"/g, '');
}

/** The headers or fields to send, with the Content-Type that was signed when none is given. */
function withContentType(given: Record<string, string> | undefined, contentType: string) {
  const all = { ...given };
  if (!header(all, 'Content-Type')) all['Content-Type'] = contentType;
  return all;
}

/** A presigned POST: the policy fields first, the file last. S3 ignores every field after `file`. */
function sendAsForm(xhr: XMLHttpRequest, file: File, target: PresignedUpload, contentType: string) {
  const form = new FormData();
  const fields = withContentType(target.fields, contentType);
  for (const [key, value] of Object.entries(fields)) form.append(key, value);
  form.append('file', file);
  xhr.send(form);
}

/**
 * A presigned PUT: the File itself is the body. Raw bytes, never base64 or text, so nothing is
 * re-encoded on the way.
 */
function sendAsBody(xhr: XMLHttpRequest, file: File, target: PresignedUpload, contentType: string) {
  const headers = withContentType(target.headers, contentType);
  for (const [key, value] of Object.entries(headers)) xhr.setRequestHeader(key, value);
  xhr.send(file);
}

/** Sends the file to the presigned address. Resolves with the ETag, rejects with a readable reason. */
function send(
  file: File,
  target: PresignedUpload,
  contentType: string,
  signal: AbortSignal,
  onProgress: (fraction: number) => void,
) {
  return new Promise<{ etag?: string }>((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    const method = target.method ?? 'PUT';
    xhr.open(method, target.url);

    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) onProgress(event.loaded / event.total);
    };
    xhr.onload = () => {
      const succeeded = xhr.status >= 200 && xhr.status < 300;
      if (!succeeded) {
        reject(explain(xhr.status, xhr.responseText));
        return;
      }
      resolve({ etag: readEtag(xhr) });
    };
    xhr.onerror = () => reject(explain(0, ''));
    xhr.onabort = () => reject(new DOMException('Upload cancelled', 'AbortError'));
    signal.addEventListener('abort', () => xhr.abort(), { once: true });

    if (method === 'POST') {
      sendAsForm(xhr, file, target, contentType);
      return;
    }
    sendAsBody(xhr, file, target, contentType);
  });
}

const wait = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const timer = setTimeout(resolve, ms);
    signal.addEventListener(
      'abort',
      () => {
        clearTimeout(timer);
        reject(new DOMException('Upload cancelled', 'AbortError'));
      },
      { once: true },
    );
  });

/**
 * Uploader for `FileUpload` / `useFileUpload` that sends each file straight from the browser to S3
 * (or anything S3-compatible) with a presigned URL from your server.
 *
 * What it takes care of:
 * - the body is the file's raw bytes;
 * - the `Content-Type` sent is the one handed to `presign`, so the signature matches;
 * - the file name given to `presign` is NFC-normalised;
 * - progress, cancel, retry on network errors, and S3 error codes turned into readable messages.
 *
 * Not covered: multipart upload. One request per file, so 5 GB at most and no resume.
 */
export function createS3Uploader({
  presign,
  retries = 2,
}: S3UploaderOptions): Uploader<S3UploadResult> {
  return async (file, { name, signal, onProgress }) => {
    const contentType = file.type || 'application/octet-stream';
    for (let attempt = 0; ; attempt += 1) {
      try {
        // A fresh signature for every attempt: the previous one may have expired.
        const target = await presign({ name, contentType, size: file.size }, signal);
        const { etag } = await send(file, target, contentType, signal, onProgress);
        return {
          key: target.key,
          url: target.url.split('?')[0],
          etag,
          name,
          size: file.size,
          contentType,
        };
      } catch (error) {
        // Worth another try: the network dropped (0) or the server failed (5xx).
        if (!(error instanceof S3UploadError)) throw error;
        if (error.status !== 0) {
          if (error.status < 500) throw error;
        }
        // No more tries: the person cancelled, or the tries are used up.
        if (signal.aborted) throw error;
        if (attempt >= retries) throw error;
        onProgress(0);
        await wait(500 * 2 ** attempt, signal);
      }
    }
  };
}
