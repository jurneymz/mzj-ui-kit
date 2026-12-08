import type { Uploader } from '../../file-upload/types';

/** Stand-in for `createS3Uploader({ presign })`, so a story needs no server. Takes about a second. */
export const demoUpload: Uploader<{ key: string }> = (file, { name, signal, onProgress }) =>
  new Promise((resolve, reject) => {
    let sent = 0;
    const timer = setInterval(() => {
      sent += 0.25;
      onProgress(sent);
      if (sent >= 1) {
        clearInterval(timer);
        resolve({ key: `uploads/${file.size}-${name}` });
      }
    }, 200);
    signal.addEventListener('abort', () => {
      clearInterval(timer);
      reject(new DOMException('Upload cancelled', 'AbortError'));
    });
  });
