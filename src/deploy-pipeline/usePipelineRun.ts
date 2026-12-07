import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import type { LogEntry, RunStatus, Stage, StageState } from './types';

export interface PipelineRun {
  status: RunStatus;
  /** Seconds since the run started, capped at `total`. */
  elapsed: number;
  total: number;
  stages: StageState[];
  /** The stage in progress, or the last one once the run is done. */
  current: StageState | undefined;
  /** Log lines printed so far for the current stage. */
  log: LogEntry[];
  start: () => void;
  reset: () => void;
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
function stageStates(stages: Stage[], status: RunStatus, elapsed: number): StageState[] {
  let startsAt = 0;
  return stages.map((stage) => {
    const state = stateOf(stage, startsAt, status, elapsed);
    startsAt += stage.duration;
    return state;
  });
}

/** The stage that is running, or the last one when the run is done. */
function currentStage(states: StageState[], status: RunStatus): StageState | undefined {
  if (status === 'done') return states[states.length - 1];
  return states.find((state) => state.status === 'active');
}

/** A little more than nothing, so a line due exactly now is not lost to rounding. */
const ROUNDING = 1e-6;

/**
 * The lines of the running stage that have appeared so far. They are spread evenly over the
 * stage: the command at the start, the last line when the stage ends.
 */
function logSoFar(current: StageState | undefined): LogEntry[] {
  if (!current) return [];
  const { stage, elapsed } = current;
  const gaps = Math.max(stage.log.length - 1, 1);
  const between = stage.duration / gaps;
  return stage.log.filter((_, index) => index * between <= elapsed + ROUNDING);
}

/**
 * Headless pipeline timer. It owns no markup, so the parts can be rearranged freely,
 * or you can skip this hook and drive the parts from real deployment events.
 */
export function usePipelineRun(stages: Stage[], onComplete?: () => void): PipelineRun {
  const total = useMemo(() => stages.reduce((sum, s) => sum + s.duration, 0), [stages]);
  const [status, setStatus] = useState<RunStatus>('idle');
  const [elapsed, setElapsed] = useState(0);
  const frame = useRef(0);
  // The newest `onComplete`, for the animation callback that runs long after the render that started it.
  const done = useRef(onComplete);
  useEffect(() => {
    done.current = onComplete;
  });

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);
  useEffect(() => stop, [stop]);

  const start = useCallback(() => {
    stop();
    const t0 = performance.now();
    setElapsed(0);
    setStatus('running');
    const tick = (now: number) => {
      const t = Math.min((now - t0) / 1000, total);
      setElapsed(t);
      if (t < total) frame.current = requestAnimationFrame(tick);
      else {
        setStatus('done');
        if (done.current) done.current();
      }
    };
    frame.current = requestAnimationFrame(tick);
  }, [total, stop]);

  const reset = useCallback(() => {
    stop();
    setElapsed(0);
    setStatus('idle');
  }, [stop]);

  const states = useMemo(() => stageStates(stages, status, elapsed), [stages, status, elapsed]);
  const current = currentStage(states, status);
  const log = useMemo(() => logSoFar(current), [current]);

  return { status, elapsed, total, stages: states, current, log, start, reset };
}
