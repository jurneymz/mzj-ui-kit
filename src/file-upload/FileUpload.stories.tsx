import type { Meta, StoryObj } from '@storybook/react-vite';
import { FileUpload } from './FileUpload';
import type { Uploader } from './types';
import * as st from '../storybook/story.css';

/**
 * Stand-in for a real upload so the stories need no server: progress over about two seconds.
 * A file whose name contains "fail" is refused, to show the error state.
 * In an app, pass `createS3Uploader({ presign })` instead.
 */
const demoUpload: Uploader<{ key: string }> = (file, { name, signal, onProgress }) =>
  new Promise((resolve, reject) => {
    let sent = 0;
    const timer = setInterval(() => {
      sent += 0.1;
      onProgress(sent);
      // A file with "fail" in its name breaks off half-way.
      const breaksOff = name.toLowerCase().includes('fail') && sent >= 0.5;
      if (breaksOff) {
        clearInterval(timer);
        reject(new Error('The server refused this file.'));
      } else if (sent >= 1) {
        clearInterval(timer);
        resolve({ key: `uploads/${file.size}-${name}` });
      }
    }, 200);
    signal.addEventListener('abort', () => {
      clearInterval(timer);
      reject(new DOMException('Upload cancelled', 'AbortError'));
    });
  });

const meta = {
  title: 'Parts/Files/FileUpload',
  component: FileUpload,
  args: {
    label: 'Attachments',
    description: 'PDF or images, up to 10 MB each, 5 files at most.',
    upload: demoUpload,
    accept: '.pdf,image/*',
    maxSize: 10 * 1024 * 1024,
    maxFiles: 5,
  },
  argTypes: { upload: { control: false } },
  decorators: [
    (Story) => (
      <div className={st.wide}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FileUpload>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Multiple: Story = {};
export const SingleFile: Story = {
  args: {
    label: 'Profile photo',
    description: 'One image, up to 2 MB. Choosing another replaces it.',
    multiple: false,
    accept: 'image/*',
    maxSize: 2 * 1024 * 1024,
  },
};
export const Required: Story = { args: { required: true } };
export const WithError: Story = { args: { required: true, error: 'Add at least one file.' } };
export const Disabled: Story = { args: { disabled: true } };
