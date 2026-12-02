import type { Meta, StoryObj } from '@storybook/react-vite';
import { useStoryText } from '../storybook/storyLocale';
import type { StepMarkKind, StepOrientation } from './StepItem';
import { StepNavigation } from './StepNavigation';

interface ExampleProps {
  /** The step being worked on, starting at 0. 4 means everything is done. */
  current?: number;
  orientation?: StepOrientation;
  /** Something said about the second step, besides where it is. */
  second?: StepMarkKind;
}

/**
 * Where the person is in a task with several steps. Done steps have a grey circle and a tick, the
 * step being worked on is filled and has a ring, the steps ahead are empty circles.
 */
function Example({ current = 1, orientation = 'horizontal', second }: ExampleProps) {
  const t = useStoryText();

  return (
    <StepNavigation
      label={t('Steps of the application')}
      current={current}
      orientation={orientation}
      steps={[
        { title: t('Your details') },
        {
          title: t('Documents'),
          description: t('Identity document and bank account'),
          state: second,
        },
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
/** The step failed: a red number, an icon and the word "Error" under the circle. */
export const WithError: Story = { args: { second: 'error' } };
/** A finished step is being changed while a later one is current. */
export const Editing: Story = { args: { current: 2, second: 'editing' } };
/** The step was left out: a thin dashed circle, and "Skipped" for screen readers. */
export const Skipped: Story = { args: { current: 2, second: 'skipped' } };
export const Vertical: Story = { args: { orientation: 'vertical' } };
export const VerticalWithError: Story = { args: { orientation: 'vertical', second: 'error' } };
