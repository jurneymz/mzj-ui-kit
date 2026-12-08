import type { Meta, StoryObj } from '@storybook/react-vite';
import { SendEmailApproval } from '../storybook/chat/SendEmailApproval';
import * as st from '../storybook/story.css';

/**
 * An assistant asks before it does something that cannot be taken back. Press a button: the buttons
 * give way to the outcome. Name the main button after what it does ("Send"), not "OK".
 */
const meta = {
  title: 'Parts/Chat and AI/ApprovalRequest',
  component: SendEmailApproval,
  decorators: [
    (Story) => (
      <div className={st.medium}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof SendEmailApproval>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {};
export const Approved: Story = { args: { startAs: 'approved' } };
export const Rejected: Story = { args: { startAs: 'rejected' } };
