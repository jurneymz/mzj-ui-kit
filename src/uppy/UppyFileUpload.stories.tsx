import { useState } from 'react';
import Uppy from '@uppy/core';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileUpload } from '../file-upload/FileUpload';
import { uppyAccept, useUppyUpload } from './index';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';

/**
 * A real Uppy instance. In an app you would add your upload plugin here, e.g.
 * `.use(AwsS3, { endpoint: '/api/s3' })`. The story has no server, so a stand-in uploader
 * reports progress for about two seconds; a file whose name contains "fail" is refused.
 */
function createUppy() {
  const uppy = new Uppy({
    restrictions: {
      maxFileSize: 10 * 1024 * 1024,
      maxNumberOfFiles: 5,
      allowedFileTypes: ['.pdf', 'image/*'],
    },
  });
  uppy.addUploader(async (fileIDs) => {
    const files = fileIDs.map((id) => uppy.getFile(id));
    uppy.emit('upload-start', files);
    await Promise.all(
      files.map(async (file) => {
        const total = file.size ?? 0;
        for (let step = 1; step <= 10; step += 1) {
          await new Promise((resolve) => setTimeout(resolve, 200));
          if (!uppy.getFile(file.id)) return; // removed meanwhile
          // A file with "fail" in its name breaks off half-way.
          const breaksOff = step === 5 && Boolean(file.name?.toLowerCase().includes('fail'));
          if (breaksOff) {
            uppy.emit(
              'upload-error',
              uppy.getFile(file.id),
              new Error('The server refused this file.'),
            );
            return;
          }
          uppy.emit('upload-progress', uppy.getFile(file.id), {
            uploadStarted: Date.now(),
            bytesUploaded: (total * step) / 10,
            bytesTotal: total,
          });
        }
        uppy.emit('upload-success', uppy.getFile(file.id), {
          status: 200,
          uploadURL: `https://files.example.com/${file.id}`,
        });
      }),
    );
  });
  return uppy;
}

function UppyDemo() {
  const [uppy] = useState(createUppy);
  const controller = useUppyUpload(uppy);
  return (
    <div className={st.wide}>
      <FileUpload
        label={<T>Attachments</T>}
        description={
          <T>PDF or images, up to 10 MB each, 5 files at most. Limits come from Uppy.</T>
        }
        controller={controller}
        accept={uppyAccept(uppy)}
      />
    </div>
  );
}

const meta = {
  title: 'Parts/Files/FileUpload with Uppy',
  component: UppyDemo,
} satisfies Meta<typeof UppyDemo>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
