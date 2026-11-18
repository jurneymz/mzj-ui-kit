import type { Meta, StoryObj } from '@storybook/react-vite';
import { RecipientsTable } from './RecipientsTable';
import { SharePaymentLinkDialog } from './SharePaymentLinkDialog';

const meta = {
  title: 'Examples/Payment links',
  component: RecipientsTable,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div style={{ minHeight: 640, padding: 16 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof RecipientsTable>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Press "Share link" on a row to open the dialog. */
export const Recipients: Story = {};

export const ShareDialogOpen: Story = {
  tags: ['!autodocs'],
  render: () => (
    <SharePaymentLinkDialog open onClose={() => {}} link="https://pay.example.com/l/6329103" />
  ),
};
