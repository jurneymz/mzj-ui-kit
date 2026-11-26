import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { vars } from '../theme/tokens.css';
import { defaultStages } from './defaultStages';
import { LogView } from './LogView';
import { Panel } from './Panel';
import { PipelineCard } from './PipelineCard';
import { PipelineFooter } from './PipelineFooter';
import { PipelineHeader } from './PipelineHeader';
import { ProgressBar } from './ProgressBar';
import { ReadyPanel } from './ReadyPanel';
import { RefChip } from './RefChip';
import { StageList } from './StageList';
import { StageRow } from './StageRow';
import { StatusIcon } from './StatusIcon';
import { StatusIndicator } from './StatusIndicator';
import { Step } from './Step';
import { Stepper } from './Stepper';
import * as st from '../storybook/story.css';

const [build, test, preview] = defaultStages;
const meta = { title: 'Parts/Feedback/Pipeline' } satisfies Meta;
export default meta;
type Story = StoryObj<typeof meta>;

export const StatusIndicators: Story = {
  render: () => (
    <div className={st.partsRow}>
      <StatusIndicator status="idle" label="Idle" />
      <StatusIndicator status="running" label="Running · Test" />
      <StatusIndicator status="done" label="Deployed" />
    </div>
  ),
};
export const Chip: Story = { render: () => <RefChip branch="main" sha="a3f7c1d" /> };
export const ProgressBars: Story = {
  render: () => (
    <div className={st.wider}>
      <ProgressBar value={0} status="idle" />
      <ProgressBar value={0.45} status="running" />
      <ProgressBar value={1} status="done" />
    </div>
  ),
};
export const StatusIcons: Story = {
  render: () => (
    <div className={st.partsRow}>
      <StatusIcon status="pending" />
      <StatusIcon status="active" />
      <StatusIcon status="done" />
    </div>
  ),
};
export const Steps: Story = {
  render: () => (
    <div className={st.partFrameContainer}>
      <Stepper aria-label="Stages">
        <Step label={build.label} icon={build.icon} status="done" time="2.0s" />
        <Step label={test.label} icon={test.icon} status="active" time="1.2s" connector="active" />
        <Step label={preview.label} icon={preview.icon} status="pending" connector="pending" />
      </Stepper>
    </div>
  ),
};
export const Stages: Story = {
  render: () => (
    <div className={st.partFrame}>
      <StageList aria-label="Stage status">
        <StageRow label="Build" status="done" duration="2.0s" />
        <StageRow label="Test" status="active" />
        <StageRow label="Preview" status="pending" />
      </StageList>
    </div>
  ),
};
export const Ready: Story = {
  render: () => (
    <div className={st.partFrame}>
      <ReadyPanel title="Ready to deploy" description="Run the four-stage pipeline against main" />
    </div>
  ),
};
export const Log: Story = {
  render: () => (
    <div className={st.partFrame}>
      <LogView entries={test.log} />
    </div>
  ),
};
export const LogEmpty: Story = {
  render: () => (
    <div className={st.partFrame}>
      <LogView entries={[]} />
    </div>
  ),
};

/** The same parts arranged into a different card, to show they are not tied to deployments. */
export const CustomCard: Story = {
  render: () => (
    <PipelineCard aria-label="Nightly export">
      <PipelineHeader
        title="Nightly export"
        meta={<RefChip branch="release" sha="9c2e41b" />}
        status={<StatusIndicator status="done" label="Finished" />}
      />
      <ProgressBar value={1} status="done" label="Export progress" />
      <Panel>
        <ReadyPanel title="Export finished" description="3 files written" />
      </Panel>
      <PipelineFooter
        status="done"
        elapsed={12}
        total={12}
        labels={{ idle: 'Idle', done: 'Finished' }}
        action={
          <Button size="sm" variant="outline">
            Open
          </Button>
        }
      />
    </PipelineCard>
  ),
};
