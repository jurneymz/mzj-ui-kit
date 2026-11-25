import { useEffect, useRef, useState } from 'react';
import type { ToolCallStatus } from '../chat/ToolCall';
import type { StoryText } from './storyDictionary';
import type { TranslateStoryText } from './storyLocale';

/** One piece of an answer, in the order it appeared: something said, or a tool that was used. */
export type AnswerPart =
  | { kind: 'text'; text: string }
  | { kind: 'tool'; name: string; detail: string; status: ToolCallStatus };

export interface AssistantDemoMessage {
  id: number;
  role: 'user' | 'assistant';
  /** What the person asked. Empty for an answer. */
  text: string;
  /** The answer, piece by piece. Empty for a question. */
  parts: AnswerPart[];
  /** The answer is complete (or was stopped). */
  done: boolean;
  failed: boolean;
}

export interface AssistantDemoOptions {
  /** The assistant uses tools before and while it answers. Without it, it only writes. */
  tools?: boolean;
  /** Start with one question already answered. */
  answered?: boolean;
  /** Answers break off, to show the error state. */
  failing?: boolean;
}

/** What the made-up assistant does, in order. Text is written out a few characters at a time. */
type Step =
  { kind: 'text'; text: StoryText } | { kind: 'tool'; name: StoryText; detail: StoryText };

const ANSWER: StoryText =
  'You can apply online. Prepare an identity document and your bank account details, then fill in the form. It takes about 10 minutes.';

const plainScript: Step[] = [{ kind: 'text', text: ANSWER }];
const toolScript: Step[] = [
  {
    kind: 'tool',
    name: 'Searching the application guide',
    detail: 'Query: how to apply. 3 pages found.',
  },
  { kind: 'text', text: 'I found the steps. I will check the fee as well.' },
  { kind: 'tool', name: 'Calculating the fee', detail: 'Result: 300 yen.' },
  { kind: 'text', text: ANSWER },
  { kind: 'text', text: 'The fee is 300 yen.' },
];

/** The pause before anything arrives, when the spinner shows. */
const THINKING_TIME = 600;
const TOOL_TIME = 900;
const TYPING_TICK = 40;
const CHARACTERS_PER_TICK = 3;
/** In the failing story, the answer breaks off after this many characters. */
const FAILS_AFTER = 12;

/**
 * A made-up assistant for the Assistant stories. No model is called: it plays a script.
 * With `tools`, it shows each tool call as running, then done, and writes between them, one step
 * after another. It can be stopped, and asked to answer again.
 */
export function useAssistantDemo(
  t: TranslateStoryText,
  { tools = false, answered = false, failing = false }: AssistantDemoOptions,
) {
  const script = tools ? toolScript : plainScript;

  /** The whole script as it looks when finished (or broken off, in the failing story). */
  const finishedParts = (): AnswerPart[] => {
    const parts: AnswerPart[] = script.map((step) =>
      step.kind === 'text'
        ? { kind: 'text', text: t(step.text) }
        : { kind: 'tool', name: t(step.name), detail: t(step.detail), status: 'done' },
    );
    if (!failing) return parts;
    const firstText = parts.findIndex((part) => part.kind === 'text');
    const broken = parts.slice(0, firstText + 1);
    const last = broken[firstText];
    if (last.kind === 'text')
      broken[firstText] = { ...last, text: last.text.slice(0, FAILS_AFTER) };
    return broken;
  };

  const first: AssistantDemoMessage[] = answered
    ? [
        { id: 1, role: 'user', text: t('How do I apply?'), parts: [], done: true, failed: false },
        { id: 2, role: 'assistant', text: '', parts: finishedParts(), done: true, failed: failing },
      ]
    : [];

  const [messages, setMessages] = useState(first);
  const [busy, setBusy] = useState(false);
  const nextId = useRef(first.length);
  // Each run has a number. Stopping (or starting another run) changes it, and the old run gives up.
  const run = useRef(0);

  useEffect(
    () => () => {
      run.current += 1;
    },
    [],
  );

  const change = (id: number, update: (message: AssistantDemoMessage) => AssistantDemoMessage) => {
    setMessages((before) =>
      before.map((message) => (message.id === id ? update(message) : message)),
    );
  };

  /** Replaces the last part of the answer `id`. */
  const changeLastPart = (id: number, part: AnswerPart) => {
    change(id, (message) => ({ ...message, parts: [...message.parts.slice(0, -1), part] }));
  };
  const addPart = (id: number, part: AnswerPart) => {
    change(id, (message) => ({ ...message, parts: [...message.parts, part] }));
  };

  const finish = (id: number, failed: boolean) => {
    run.current += 1;
    setBusy(false);
    change(id, (message) => ({
      ...message,
      done: true,
      failed,
      // A tool that was still running when the answer ended did not finish.
      parts: message.parts.map((part) =>
        part.kind === 'tool' && part.status === 'running' ? { ...part, status: 'failed' } : part,
      ),
    }));
  };

  /** Plays the script into a new assistant message. */
  const write = async () => {
    nextId.current += 1;
    const id = nextId.current;
    run.current += 1;
    const mine = run.current;
    const stopped = () => run.current !== mine;
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    setMessages((before) => [
      ...before,
      { id, role: 'assistant', text: '', parts: [], done: false, failed: false },
    ]);
    setBusy(true);

    await wait(THINKING_TIME);
    if (stopped()) return;

    for (const step of script) {
      if (step.kind === 'tool') {
        const tool = { kind: 'tool', name: t(step.name), detail: t(step.detail) } as const;
        addPart(id, { ...tool, status: 'running' });
        await wait(TOOL_TIME);
        if (stopped()) return;
        changeLastPart(id, { ...tool, status: 'done' });
        continue;
      }

      const whole = t(step.text);
      addPart(id, { kind: 'text', text: '' });
      for (let written = CHARACTERS_PER_TICK; ; written += CHARACTERS_PER_TICK) {
        await wait(TYPING_TICK);
        if (stopped()) return;
        if (failing && written > FAILS_AFTER) {
          finish(id, true);
          return;
        }
        changeLastPart(id, { kind: 'text', text: whole.slice(0, written) });
        if (written >= whole.length) break;
      }
    }
    finish(id, false);
  };

  const ask = (text: string) => {
    nextId.current += 1;
    const id = nextId.current;
    setMessages((before) => [
      ...before,
      { id, role: 'user', text, parts: [], done: true, failed: false },
    ]);
    void write();
  };

  const stop = () => finish(nextId.current, false);

  /** Drops the last answer and writes it again. */
  const regenerate = () => {
    setMessages((before) => before.slice(0, -1));
    void write();
  };

  return { messages, busy, ask, stop, regenerate };
}

/** The text of an answer without its tool calls: what "Copy" puts on the clipboard. */
export function textOf(message: AssistantDemoMessage) {
  const texts = [];
  for (const part of message.parts) if (part.kind === 'text') texts.push(part.text);
  return texts.join('\n');
}
