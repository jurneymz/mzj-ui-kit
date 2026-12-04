import { useMemo } from 'react';
import { defaultStages } from './defaultStages';
import { seconds } from './format';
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
import { StatusIndicator } from './StatusIndicator';
import { Step } from './Step';
import { Stepper } from './Stepper';
import type { Stage } from './types';
import { usePipelineRun } from './usePipelineRun';
import * as s from './DeployPipeline.css';
import { RunButton } from './RunButton';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { useChangedSinceMount } from '../theme/useChangedSinceMount';

export interface DeployPipelineProps {
  className?: string;
  title?: string;
  branch?: string;
  sha?: string;
  /** Defaults to `defaultStages`. */
  stages?: Stage[];
  onComplete?: () => void;
}

/** The assembled widget. Every part below is exported, so copy this file to build your own arrangement. */
export function DeployPipeline({
  className,
  title: titleProp,
  branch = 'main',
  sha = 'a3f7c1d',
  stages: stagesProp,
  onComplete,
}: DeployPipelineProps) {
  const { pipeline } = useMessages();
  const title = titleProp ?? pipeline.title;

  // The sample stages take their names from the locale; stages passed in keep their own labels.
  const stages = useMemo(() => {
    if (stagesProp) return stagesProp;
    return defaultStages.map((stage) => ({
      ...stage,
      label: pipeline.stageNames[stage.id as keyof typeof pipeline.stageNames] ?? stage.label,
    }));
  }, [stagesProp, pipeline]);
  const run = usePipelineRun(stages, onComplete);
  const idle = run.status === 'idle';
  // The newcomer fades in when the two take turns, not when the page opens on one of them.
  const switched = useChangedSinceMount(idle);
  let currentLabel = '';
  if (run.current) currentLabel = run.current.stage.label;

  let statusLabel = pipeline.running(currentLabel);
  if (run.status === 'idle') statusLabel = pipeline.idle;
  if (run.status === 'done') statusLabel = pipeline.deployed;

  return (
    <PipelineCard className={className} aria-label={title}>
      <PipelineHeader
        title={title}
        meta={<RefChip branch={branch} sha={sha} />}
        status={<StatusIndicator status={run.status} label={statusLabel} />}
      />
      <ProgressBar value={run.elapsed / run.total} status={run.status} />

      <Panel>
        <Stepper aria-label={pipeline.stages}>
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
        <div key={idle ? 'ready' : 'stages'} className={cx(switched && s.fadeIn)}>
          {idle && (
            <ReadyPanel
              title={pipeline.readyTitle}
              description={pipeline.readyDescription(stages.length, branch)}
            />
          )}
          {!idle && (
            <StageList aria-label={pipeline.stageStatus}>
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
