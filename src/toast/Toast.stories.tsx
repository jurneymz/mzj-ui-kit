import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '@/storybook/story.css';
import { ToastDemo } from '@/samples/feedback/ToastDemo';
import { ToastProvider } from './ToastProvider';

/**
 * A short result that needs no answer. Put `ToastProvider` once around the app, then call
 * `useToast()` anywhere: `toast({ message: 'Saved.' })`. It closes itself after 6 seconds.
 */
const meta = {
  title: 'Parts/Feedback/Toast',
  component: ToastDemo,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <ToastProvider>
        <div className={st.stage}>
          {/* The toast shows at the top: the buttons sit below it. */}
          <div className={st.roomAbove}>
            <Story />
          </div>
        </div>
      </ToastProvider>
    ),
  ],
} satisfies Meta<typeof ToastDemo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Shown: Story = { args: { startShown: true }, tags: ['!autodocs'] };
