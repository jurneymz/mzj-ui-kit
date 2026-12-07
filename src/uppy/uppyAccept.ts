import type { UppyLike } from './uppyTypes';

/** `accept` string for `FileUpload` from Uppy's `restrictions.allowedFileTypes`. */
export function uppyAccept(uppy: UppyLike): string | undefined {
  const { restrictions } = uppy.opts;
  if (!restrictions) return undefined;
  if (!restrictions.allowedFileTypes) return undefined;
  if (restrictions.allowedFileTypes.length === 0) return undefined;
  return restrictions.allowedFileTypes.join(',');
}
