/**
 * File names are where uploads usually break.
 *
 * - macOS hands over Korean and Japanese names in decomposed form (NFD): "가" arrives as "ᄀ" + "ᅡ".
 *   Stored like that, the name looks right on a Mac and broken on Windows, and no longer matches a search.
 * - HTTP headers and S3 metadata are ASCII only, so a raw non-ASCII name in a header breaks the request
 *   or the signature.
 */

/** Composed (NFC) form, no path, no control characters. Use this for display, keys and database rows. */
export function normalizeFileName(name: string): string {
  const cleaned = name
    .normalize('NFC')
    .replace(/[\u0000-\u001f\u007f]/g, '')
    .replace(/[\\/]/g, '_')
    .trim();
  return cleaned || 'file';
}

/** Extension in lower case with the dot (".pdf"), or '' when there is none. */
export function fileExtension(name: string): string {
  const dot = name.lastIndexOf('.');
  // A dot at the very start (".gitignore") or at the very end ("notes.") is not an extension.
  const hasExtension = dot > 0 && dot < name.length - 1;
  if (!hasExtension) return '';
  return name.slice(dot).toLowerCase();
}

/**
 * `Content-Disposition` value that carries a non-ASCII file name safely (RFC 6266 / RFC 5987).
 * Sign it into the presigned URL on the server so downloads get the original name back.
 */
export function contentDisposition(
  name: string,
  type: 'attachment' | 'inline' = 'attachment',
): string {
  const safe = normalizeFileName(name);
  const ascii = safe.replace(/[^\x20-\x7e]/g, '_').replace(/["\\]/g, '_');
  const encoded = encodeURIComponent(safe).replace(
    /['()*]/g,
    (char) => `%${char.charCodeAt(0).toString(16).toUpperCase()}`,
  );
  return `${type}; filename="${ascii}"; filename*=UTF-8''${encoded}`;
}

/** "1.2 MB". Uses 1024 steps, like the file managers people compare against. */
export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const units = ['KB', 'MB', 'GB', 'TB'];
  let value = bytes / 1024;
  let unit = 0;
  while (value >= 1024 && unit < units.length - 1) {
    value /= 1024;
    unit += 1;
  }
  // One decimal under ten ("1.2 MB"), none from ten on ("12 MB").
  let amount = value.toFixed(1);
  if (value >= 10) amount = String(Math.round(value));
  return `${amount} ${units[unit]}`;
}
