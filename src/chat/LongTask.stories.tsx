import type { Meta, StoryObj } from '@storybook/react-vite';
import type { StepMarkKind } from '../step-navigation/StepItem';
import { StepNavigation } from '../step-navigation/StepNavigation';
import { LongTaskStatus } from '../storybook/chat/LongTaskStatus';
import { LongTaskTools } from '../storybook/chat/LongTaskTools';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import {
  LONG_TASK,
  useLongTaskDemo,
  type LongTaskOptions,
} from '../storybook/chat/useLongTaskDemo';
import { UsageMeter } from '../usage/UsageMeter';

/** The made-up limit of the task. */
const TOKEN_LIMIT = 200000;

/**
 * An agent working through a plan for many minutes, from parts: `StepNavigation` (down) says where
 * it is, `ToolCall`s under the current step say what it is doing there, a `Banner` says how long it takes and that
 * the page can be left, and `UsageMeter` shows what it has cost so far.
 */
function Example(options: LongTaskOptions) {
  const t = useStoryText();
  const task = useLongTaskDemo(options);
  const number = new Intl.NumberFormat();

  // What the agent is doing shows under the step it is working on.
  const steps = LONG_TASK.map((stage, index) => {
    const isCurrent = index === task.stage;
    let description;
    let state: StepMarkKind | undefined;
    if (isCurrent) {
      if (task.working) description = <LongTaskTools tools={task.tools} />;
      if (task.failed) {
        description = <LongTaskTools tools={task.tools} />;
        state = 'error';
      }
    }
    return { title: t(stage.title), description, state };
  });
  const used = task.usage.inputTokens + task.usage.outputTokens;

  return (
    <div className={st.longTask}>
      <h1 className={st.pageTitle}>
        <T>Proposal draft</T>
      </h1>
      <LongTaskStatus
        started={task.started}
        done={task.done}
        failed={task.failed}
        onStart={task.start}
        onRetry={task.retry}
      />
      <StepNavigation
        label={t('Steps of the draft')}
        steps={steps}
        current={task.stage}
        orientation="vertical"
      />
      <UsageMeter
        label={<T>Tokens used by this task</T>}
        used={used}
        limit={TOKEN_LIMIT}
        unit={<T>tokens</T>}
      >
        {t('Input')} {number.format(task.usage.inputTokens)} · {t('Output')}{' '}
        {number.format(task.usage.outputTokens)}
      </UsageMeter>
    </div>
  );
}

const meta = {
  title: 'Examples/Chat and AI/Long task',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Press "Start writing": the steps are worked through one after another. */
export const NotStarted: Story = {};
export const Working: Story = { args: { startAt: 3, running: true } };
/** The third step fails: it is marked, the banner says what to do, and "Try again" goes on. */
export const Failed: Story = { args: { startAt: 4, running: true, failAt: 4 } };
export const Done: Story = { args: { startAt: 7, running: true } };
