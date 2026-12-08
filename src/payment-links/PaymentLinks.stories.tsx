import type { Meta, StoryObj } from '@storybook/react-vite';
import { OpenShareDialog } from '../storybook/data/OpenShareDialog';
import { sampleRecipients } from '../storybook/data/sampleRecipients';
import { useStoryText } from '../storybook/storyLocale';
import * as st from '../storybook/story.css';
import { RecipientsTable } from './RecipientsTable';

/** The table with made-up recipients. Press "Share link" on a row to open the dialog. */
function Example() {
  const t = useStoryText();
  return <RecipientsTable recipients={sampleRecipients(t)} />;
}

const meta = {
  title: 'Examples/Screens/Payment links',
  component: Example,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className={st.stageTall}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Recipients: Story = {};

export const ShareDialogOpen: Story = { tags: ['!autodocs'], render: OpenShareDialog };
