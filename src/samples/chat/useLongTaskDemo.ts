import { useEffect, useState } from 'react';
import type { ToolCallStatus } from '@/chat/ToolCall';
import type { StoryText } from '@/storybook/storyDictionary';

export interface LongTaskStage {
  title: StoryText;
  /** What the agent does in this stage, one after another. */
  tools: StoryText[];
}

/** The made-up plan of a long task: four stages, each a few tool calls. */
export const LONG_TASK: LongTaskStage[] = [
  { title: 'Read the request', tools: ['Reading the uploaded file', 'Listing the requirements'] },
  {
    title: 'Search similar proposals',
    tools: ['Searching past proposals', 'Comparing 3 documents'],
  },
  { title: 'Write the draft', tools: ['Writing the outline', 'Writing each section'] },
  { title: 'Review', tools: ['Checking against the requirements'] },
];

const TOTAL = LONG_TASK.reduce((count, stage) => count + stage.tools.length, 0);
const TICK = 900;
/** Made-up cost of one tool call. */
const INPUT_PER_TOOL = 21400;
const OUTPUT_PER_TOOL = 3600;

export interface LongTaskTool {
  name: StoryText;
  status: ToolCallStatus;
}

export interface LongTaskOptions {
  /** How many tool calls are already finished at the start. 7 is all of them. */
  startAt?: number;
  /** Start working at once, without the button. */
  running?: boolean;
  /** The tool call with this number (starting at 0) fails, and the task waits for "Try again". */
  failAt?: number;
}

/** How many tool calls the stages before `stage` have. */
function toolsBefore(stage: number): number {
  return LONG_TASK.slice(0, stage).reduce((count, earlier) => count + earlier.tools.length, 0);
}

/** The stage being worked on when `finished` tool calls are done. `LONG_TASK.length` when all are. */
function stageAt(finished: number): number {
  const notFinished = (_: LongTaskStage, index: number) => finished < toolsBefore(index + 1);
  const stage = LONG_TASK.findIndex(notFinished);
  if (stage < 0) return LONG_TASK.length;
  return stage;
}

/** The tool calls of the stage so far. One that has not started yet is not shown. */
function toolsOf(stage: number, finished: number, failed: boolean): LongTaskTool[] {
  if (stage === LONG_TASK.length) return [];
  const doneHere = finished - toolsBefore(stage);
  const started = LONG_TASK[stage].tools.slice(0, doneHere + 1);
  return started.map((name, position) => {
    let status: ToolCallStatus = 'running';
    if (failed) status = 'failed';
    if (position < doneHere) status = 'done';
    return { name, status };
  });
}

/**
 * A made-up long task for the story: one tool call finishes every moment until all are done.
 * Nothing is called. An app would get the same numbers from its backend (a stream, or polling).
 */
export function useLongTaskDemo({ startAt = 0, running = false, failAt }: LongTaskOptions) {
  // How many tool calls have finished, over the whole plan.
  const [finished, setFinished] = useState(startAt);
  const [started, setStarted] = useState(running);

  const [retried, setRetried] = useState(false);

  const done = finished >= TOTAL;
  // It fails once. After "Try again" the same tool call goes through.
  const failed = started && !retried && finished === failAt;
  const working = started && !done && !failed;

  useEffect(() => {
    if (!working) return;
    const timer = setTimeout(() => setFinished((before) => before + 1), TICK);
    return () => clearTimeout(timer);
  }, [working, finished]);

  const stage = stageAt(finished);
  const tools = toolsOf(stage, finished, failed);

  const start = () => setStarted(true);
  const retry = () => setRetried(true);

  return {
    /** The stage being worked on, starting at 0. `LONG_TASK.length` when all are done. */
    stage,
    tools,
    started,
    working,
    failed,
    done,
    usage: { inputTokens: finished * INPUT_PER_TOOL, outputTokens: finished * OUTPUT_PER_TOOL },
    start,
    retry,
  };
}
