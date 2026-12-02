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

  const states = useMemo<StageState[]>(() => {
    return stages.map((stage, index) => {
      // When this stage starts: the durations of the stages before it, added up.
      const begin = stages.slice(0, index).reduce((sum, earlier) => sum + earlier.duration, 0);
      const local = elapsed - begin;
      if (status === 'idle') return { stage, status: 'pending', elapsed: 0 };
      const finished: StageState = { stage, status: 'done', elapsed: stage.duration };
      if (status === 'done') return finished;
      if (local >= stage.duration) return finished;
      if (local >= 0) return { stage, status: 'active', elapsed: local };
      return { stage, status: 'pending', elapsed: 0 };
    });
  }, [stages, elapsed, status]);

  const current =
    status === 'done' ? states[states.length - 1] : states.find((s) => s.status === 'active');

  // Lines are spread evenly: the command at 0, the last line when the stage ends.
  const log = useMemo<LogEntry[]>(() => {
    if (!current) return [];
    const { stage, elapsed: local } = current;
    const step = stage.duration / Math.max(stage.log.length - 1, 1);
    return stage.log.filter((_, i) => i * step <= local + 1e-6);
  }, [current]);

  return { status, elapsed, total, stages: states, current, log, start, reset };
}
