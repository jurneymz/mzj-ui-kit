import { useEffect, useState } from 'react';
import type { ToolCallStatus } from '../chat/ToolCall';
import type { StoryText } from './storyDictionary';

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

  // The stage being worked on, and the state of each of its tool calls.
  let before = 0;
  let stage = LONG_TASK.length;
  let tools: LongTaskTool[] = [];
  LONG_TASK.forEach((candidate, index) => {
    const end = before + candidate.tools.length;
    // The first stage that is not finished yet is the one being worked on.
    const notFound = stage === LONG_TASK.length;
    const isCurrent = notFound && finished < end;
    if (isCurrent) {
      stage = index;
      const doneHere = finished - before;
      tools = candidate.tools.map((name, position) => {
        let status: ToolCallStatus = 'running';
        if (failed) status = 'failed';
        if (position < doneHere) status = 'done';
        return { name, status };
      });
      // A tool call that has not started yet is not shown.
      tools = tools.slice(0, doneHere + 1);
    }
    before = end;
  });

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
