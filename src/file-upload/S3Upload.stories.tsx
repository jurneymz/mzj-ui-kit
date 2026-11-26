import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileUpload } from './FileUpload';
import { createS3Uploader } from './s3';
import * as st from '../storybook/story.css';

/**
 * The real `createS3Uploader`, pointed at a presign endpoint on localhost.
 * Nothing answers there in Storybook, so a picked file fails with "Could not reach the storage server".
 * `pnpm test:behaviour` starts a stand-in for the endpoint and for S3, and uses this story to check that
 * the bytes, the file name and the Content-Type arrive intact.
 */
const upload = createS3Uploader({
  presign: async (file, signal) => {
    const response = await fetch('http://localhost:6131/presign', {
      method: 'POST',
      body: JSON.stringify(file),
      signal,
    });
    return response.json();
  },
});

function S3Upload() {
  return (
    <div className={st.wide}>
      <FileUpload label="Attachments" upload={upload} />
    </div>
  );
}

const meta = {
  title: 'Parts/Files/FileUpload with S3',
  component: S3Upload,
  tags: ['!autodocs'],
} satisfies Meta<typeof S3Upload>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
