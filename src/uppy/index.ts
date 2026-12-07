/**
 * Uppy adapter. Import from 'mzj-ui-kit/uppy'.
 *
 * Uppy keeps doing what it already does in your project: the queue, restrictions, retries, and the upload
 * itself through whichever plugin you use (@uppy/aws-s3 with multipart, tus, xhr-upload...).
 * This only swaps Uppy's own UI for the DADS one:
 *
 *   const controller = useUppyUpload(uppy);
 *   <FileUpload label="Attachments" controller={controller} />
 *
 * Written against the parts of @uppy/core that have been stable since v3. Nothing here imports Uppy,
 * so the package does not pin a version.
 */
export { useUppyUpload } from './useUppyUpload';
export { uppyAccept } from './uppyAccept';
export type { UppyFileLike, UppyLike, UppyUploadResult, UseUppyUploadOptions } from './uppyTypes';
