import type { Meta, StoryObj } from '@storybook/react-vite';
import { EveryControlDialog } from '@/samples/guides/EveryControlDialog';
import { EveryControlForm } from '@/samples/guides/EveryControlForm';
import * as st from '@/storybook/story.css';

/**
 * Which key goes where, when controls with keys of their own sit in a form or in a dialog.
 *
 * - Enter in a text box sends the form. While a list is open with a row highlighted, Enter takes
 *   the row and the form is not sent.
 * - Enter on a day of the calendar, on a menu item or on a switch does what that control does;
 *   the form is not sent.
 * - Esc closes the innermost thing that is open (a list, a calendar, a menu, a tooltip). Only
 *   when nothing inside is open does it close the dialog.
 */
const meta = {
  title: 'Guides/Keys in a form and in a dialog',
  component: EveryControlForm,
  decorators: [
    (Story) => (
      <div className={st.stageTall}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof EveryControlForm>;
export default meta;
type Story = StoryObj<typeof meta>;

export const InAForm: Story = {};
// Not on the Docs page: it starts open, and an open dialog would cover the page.
export const InADialog: Story = {
  render: () => <EveryControlDialog />,
  tags: ['!autodocs'],
};
