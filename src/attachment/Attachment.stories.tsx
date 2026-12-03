import type { Meta, StoryObj } from '@storybook/react-vite';
import { Attachment } from './Attachment';
import { AttachmentList } from './AttachmentList';

/**
 * A file that goes with a message. In the `Composer` it has a button to take it away
 * (`onRemove`); in a `Message` its name is a link (`href`). The state is said in words:
 * a file on its way, a file that failed.
 */
const meta = {
  title: 'Parts/Chat and AI/Attachment',
  component: Attachment,
  args: { name: 'application-form.pdf', size: 248_000 },
  decorators: [
    (Story) => (
      <AttachmentList aria-label="Attachments">
        <Story />
      </AttachmentList>
    ),
  ],
} satisfies Meta<typeof Attachment>;
export default meta;
type Story = StoryObj<typeof meta>;

export const InAMessage: Story = { args: { href: '#application-form' } };
export const InTheComposer: Story = { args: { onRemove: () => undefined } };
export const Uploading: Story = {
  args: { status: 'uploading', progress: 0.4, onRemove: () => undefined },
};
export const Failed: Story = {
  args: { status: 'error', error: 'The file is larger than 10 MB.', onRemove: () => undefined },
};
export const LongName: Story = {
  args: {
    name: 'documents-needed-for-the-subsidy-for-small-businesses-2026-final-version.pdf',
    onRemove: () => undefined,
  },
};
