import type { Meta, StoryObj } from '@storybook/react-vite';
import { useStoryText } from '../storybook/storyLocale';
import * as st from '../storybook/story.css';
import { UsageMeter } from './UsageMeter';

interface ExampleProps {
  used?: number;
}

/**
 * How much of a limit is used. From 80% the words under the bar say that the limit is close, at
 * 100% that it is reached; the colour of the bar changes with them.
 */
function Example({ used = 84000 }: ExampleProps) {
  const t = useStoryText();

  return (
    <div className={st.narrow}>
      <UsageMeter label={t('Tokens this month')} used={used} limit={200000} unit={t('tokens')} />
    </div>
  );
}

const meta = {
  title: 'Parts/Feedback/UsageMeter',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Within: Story = {};
export const CloseToTheLimit: Story = { args: { used: 172000 } };
export const OverTheLimit: Story = { args: { used: 214500 } };
