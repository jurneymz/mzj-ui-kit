import { Button } from '../button/Button';
import { defaultStages } from './defaultStages';
import { seconds } from './format';
import { PlayArrowIcon, UpdateIcon } from '../icons';
import { LogView } from './LogView';
import { Panel, PipelineCard } from './PipelineCard';
import { PipelineFooter } from './PipelineFooter';
import { PipelineHeader } from './PipelineHeader';
import { ProgressBar } from './ProgressBar';
import { ReadyPanel } from './ReadyPanel';
import { RefChip } from './RefChip';
import { StageList } from './StageList';
import { StageRow } from './StageRow';
import { StatusIndicator } from './StatusIndicator';
import { Step } from './Step';
import { Stepper } from './Stepper';
import type { RunStatus, Stage } from './types';
import { usePipelineRun } from './usePipelineRun';
import * as s from './DeployPipeline.css';

export interface DeployPipelineProps {
  className?: string;
  title?: string;
  branch?: string;
  sha?: string;
  /** Defaults to `defaultStages`. */
  stages?: Stage[];
  onComplete?: () => void;
}

/** The footer button: busy while running, "Deploy" before the first run, "Re-deploy" after it. */
function RunButton({
  status,
  currentLabel,
  onStart,
}: {
  status: RunStatus;
  currentLabel: string;
  onStart: () => void;
}) {
  if (status === 'running') {
    return (
      <Button size="sm" busy>
        {currentLabel}...
      </Button>
    );
  }
  if (status === 'idle') {
    return (
      <Button size="sm" icon={<PlayArrowIcon size={16} />} onClick={onStart}>
        Deploy
      </Button>
    );
  }
  return (
    <Button size="sm" icon={<UpdateIcon size={16} />} onClick={onStart}>
      Re-deploy
    </Button>
  );
}

/** The assembled widget. Every part below is exported, so copy this file to build your own arrangement. */
export default function DeployPipeline({
  className,
  title = 'Deploy Pipeline',
  branch = 'main',
  sha = 'a3f7c1d',
  stages: stagesProp,
  onComplete,
}: DeployPipelineProps) {
  const stages = stagesProp ?? defaultStages;
  const run = usePipelineRun(stages, onComplete);
  const idle = run.status === 'idle';
  let currentLabel = '';
  if (run.current) currentLabel = run.current.stage.label;

  let statusLabel = `Running · ${currentLabel}`;
  if (run.status === 'idle') statusLabel = 'Idle';
  if (run.status === 'done') statusLabel = 'Deployed';

  return (
    <PipelineCard className={className} aria-label={title}>
      <PipelineHeader
        title={title}
        meta={<RefChip branch={branch} sha={sha} />}
        status={<StatusIndicator status={run.status} label={statusLabel} />}
      />
      <ProgressBar value={run.elapsed / run.total} status={run.status} />

      <Panel>
        <Stepper aria-label="Stages">
          {run.stages.map(({ stage, status, elapsed }, i) => (
            <Step
              key={stage.id}
              label={stage.label}
              icon={stage.icon}
              status={status}
              time={status === 'pending' ? undefined : seconds(elapsed)}
              connector={i > 0 ? status : undefined} // the line into a stage lights up while that stage runs
            />
          ))}
        </Stepper>
      </Panel>

      <Panel animateHeight>
        <div key={idle ? 'ready' : 'stages'} className={s.fadeIn}>
          {idle ? (
            <ReadyPanel
              title="Ready to deploy"
              description={`Run the ${stages.length === 4 ? 'four' : stages.length}-stage pipeline against ${branch}`}
            />
          ) : (
            <StageList aria-label="Stage status">
              {run.stages.map(({ stage, status }) => (
                <StageRow
                  key={stage.id}
                  label={stage.label}
                  status={status}
                  duration={seconds(stage.duration)}
                />
              ))}
            </StageList>
          )}
        </div>
      </Panel>

      <Panel>
        <LogView entries={run.log} />
      </Panel>

      <PipelineFooter
        status={run.status}
        elapsed={run.elapsed}
        total={run.total}
        action={<RunButton status={run.status} currentLabel={currentLabel} onStart={run.start} />}
      />
    </PipelineCard>
  );
}
