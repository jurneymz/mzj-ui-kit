import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { currentStage, logSoFar, stageStates, totalDuration } from './pipelineTimeline';
import type { LogEntry, RunStatus, Stage, StageState } from './types';
import { useLatest } from '../hooks/useLatest';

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

/**
 * Headless pipeline timer. It owns no markup, so the parts can be rearranged freely,
 * or you can skip this hook and drive the parts from real deployment events.
 */
export function usePipelineRun(stages: Stage[], onComplete?: () => void): PipelineRun {
  const total = useMemo(() => totalDuration(stages), [stages]);
  const [status, setStatus] = useState<RunStatus>('idle');
  const [elapsed, setElapsed] = useState(0);
  const frame = useRef(0);
  // The newest `onComplete`, for the animation callback that runs long after the render that started it.
  const done = useLatest(onComplete);

  const stop = useCallback(() => cancelAnimationFrame(frame.current), []);
  useEffect(() => stop, [stop]);

  const start = useCallback(() => {
    stop();
    const startedAt = performance.now();
    setElapsed(0);
    setStatus('running');
    const tick = (now: number) => {
      const seconds = Math.min((now - startedAt) / 1000, total);
      setElapsed(seconds);
      if (seconds < total) {
        frame.current = requestAnimationFrame(tick);
        return;
      }
      setStatus('done');
      done.current?.();
    };
    frame.current = requestAnimationFrame(tick);
  }, [total, stop, done]);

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
