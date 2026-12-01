import type { Meta, StoryObj } from '@storybook/react-vite';
import { useStoryText } from '../storybook/storyLocale';
import type { StepOrientation } from './StepItem';
import { StepNavigation } from './StepNavigation';

interface ExampleProps {
  /** The step being worked on, starting at 0. 4 means everything is done. */
  current?: number;
  orientation?: StepOrientation;
}

/**
 * Where the person is in a task with several steps. Done steps have a grey circle and a tick, the
 * step being worked on is filled and has a ring, the steps ahead are empty circles.
 */
function Example({ current = 1, orientation = 'horizontal' }: ExampleProps) {
  const t = useStoryText();

  return (
    <StepNavigation
      label={t('Steps of the application')}
      current={current}
      orientation={orientation}
      steps={[
        { title: t('Your details') },
        { title: t('Documents'), description: t('Identity document and bank account') },
        { title: t('Check') },
        { title: t('Sent') },
      ]}
    />
  );
}

const meta = {
  title: 'Parts/Navigation/StepNavigation',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SecondStep: Story = {};
export const FirstStep: Story = { args: { current: 0 } };
export const AllDone: Story = { args: { current: 4 } };
export const Vertical: Story = { args: { orientation: 'vertical' } };
