import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { ProgressCount } from '../progress/ProgressCount';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import { ActionBar } from './ActionBar';

interface ExampleProps {
  /** How many of the three required findings are dealt with. */
  handled?: number;
}

/**
 * A bar that stays at the bottom of the window: how far the work is at the left, the button
 * that finishes it at the right. While the button cannot be used, its text says what is left.
 */
function Example({ handled = 1 }: ExampleProps) {
  const t = useStoryText();
  const left = 3 - handled;
  let confirm = t('Confirm');
  if (left > 0) confirm = t('Required findings left: ') + left;

  return (
    <ActionBar action={<Button aria-disabled={left > 0}>{confirm}</Button>}>
      <ProgressCount label={<T>Handled</T>} value={handled} max={3} />
    </ActionBar>
  );
}

const meta = {
  title: 'Parts/Actions/ActionBar',
  component: Example,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SomethingLeft: Story = {};
export const ReadyToConfirm: Story = { args: { handled: 3 } };
