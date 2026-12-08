import type { LogEntry, RunStatus, Stage, StageState } from './types';

/** How long the whole run takes: the stages one after another. */
export function totalDuration(stages: Stage[]): number {
  return stages.reduce((sum, stage) => sum + stage.duration, 0);
}

/** What one stage looks like when the run has gone on for `elapsed` seconds. */
function stateOf(stage: Stage, startsAt: number, status: RunStatus, elapsed: number): StageState {
  const waiting: StageState = { stage, status: 'pending', elapsed: 0 };
  const finished: StageState = { stage, status: 'done', elapsed: stage.duration };
  // How long this stage itself has been running. Negative: it has not started.
  const own = elapsed - startsAt;

  if (status === 'idle') return waiting;
  if (status === 'done') return finished;
  if (own >= stage.duration) return finished;
  if (own >= 0) return { stage, status: 'active', elapsed: own };
  return waiting;
}

/** Every stage of the run. A stage starts when the ones before it have taken their time. */
export function stageStates(stages: Stage[], status: RunStatus, elapsed: number): StageState[] {
  let startsAt = 0;
  return stages.map((stage) => {
    const state = stateOf(stage, startsAt, status, elapsed);
    startsAt += stage.duration;
    return state;
  });
}

/** The stage that is running, or the last one when the run is done. */
export function currentStage(states: StageState[], status: RunStatus): StageState | undefined {
  if (status === 'done') return states[states.length - 1];
  return states.find((state) => state.status === 'active');
}

/** A little more than nothing, so a line due exactly now is not lost to rounding. */
const ROUNDING = 1e-6;

/**
 * The lines of the running stage that have appeared so far. They are spread evenly over the
 * stage: the command at the start, the last line when the stage ends.
 */
export function logSoFar(current: StageState | undefined): LogEntry[] {
  if (!current) return [];
  const { stage, elapsed } = current;
  const gaps = Math.max(stage.log.length - 1, 1);
  const between = stage.duration / gaps;
  return stage.log.filter((_, index) => index * between <= elapsed + ROUNDING);
}
