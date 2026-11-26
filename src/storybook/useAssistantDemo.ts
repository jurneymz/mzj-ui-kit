import { useEffect, useRef, useState } from 'react';
import {
  answerText,
  applyAnswerEvent,
  emptyAnswer,
  type Answer,
  type AnswerEvent,
} from '../chat/answer';
import type { StoryText } from './storyDictionary';
import type { TranslateStoryText } from './storyLocale';

export interface AssistantDemoMessage {
  id: number;
  role: 'user' | 'assistant';
  /** What the person asked. Empty for an answer. */
  text: string;
  /** The answer, built from events exactly as an app builds it from its backend. */
  answer: Answer;
}

const noAnswer: Answer = { parts: [], status: 'done' };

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
const PARAGRAPH = '\n\n';
const DONE: AnswerEvent = { type: 'done' };
const FAILED: AnswerEvent = { type: 'error' };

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

  /** The events of the whole script, as a backend would send them. */
  const scriptEvents = (): AnswerEvent[] => {
    const events: AnswerEvent[] = [];
    let previous = '';
    script.forEach((step, index) => {
      const id = String(index);
      if (step.kind === 'tool') {
        events.push({ type: 'toolStart', id, name: t(step.name), detail: t(step.detail) });
        events.push({ type: 'toolEnd', id });
      } else {
        // Two texts in a row are two paragraphs.
        const whole = previous === 'text' ? PARAGRAPH + t(step.text) : t(step.text);
        events.push({ type: 'text', text: whole });
      }
      previous = step.kind;
    });
    return events;
  };

  /** The answer as it looks when finished (or broken off, in the failing story). */
  const finishedAnswer = (): Answer => {
    if (!failing) return [...scriptEvents(), DONE].reduce(applyAnswerEvent, emptyAnswer);
    const firstText = scriptEvents().find((event) => event.type === 'text');
    const broken: AnswerEvent[] = [];
    if (firstText && firstText.type === 'text')
      broken.push({ type: 'text', text: firstText.text.slice(0, FAILS_AFTER) });
    return [...broken, FAILED].reduce(applyAnswerEvent, emptyAnswer);
  };

  const first: AssistantDemoMessage[] = answered
    ? [
        { id: 1, role: 'user', text: t('How do I apply?'), answer: noAnswer },
        { id: 2, role: 'assistant', text: '', answer: finishedAnswer() },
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

  /** The one way an answer changes: an event, through the reducer of the library. */
  const send = (id: number, event: AnswerEvent) => {
    setMessages((before) =>
      before.map((message) => {
        if (message.id !== id) return message;
        return { ...message, answer: applyAnswerEvent(message.answer, event) };
      }),
    );
  };

  const finish = (id: number, event: AnswerEvent) => {
    run.current += 1;
    setBusy(false);
    send(id, event);
  };

  /** Plays the script into a new assistant message. */
  const write = async () => {
    nextId.current += 1;
    const id = nextId.current;
    run.current += 1;
    const mine = run.current;
    const stopped = () => run.current !== mine;
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    setMessages((before) => [...before, { id, role: 'assistant', text: '', answer: emptyAnswer }]);
    setBusy(true);

    await wait(THINKING_TIME);
    if (stopped()) return;

    for (const event of scriptEvents()) {
      if (event.type === 'toolStart') {
        send(id, event);
        await wait(TOOL_TIME);
        if (stopped()) return;
        continue;
      }
      if (event.type !== 'text') {
        send(id, event);
        continue;
      }

      // Text arrives a few characters at a time.
      for (let written = 0; written < event.text.length; written += CHARACTERS_PER_TICK) {
        await wait(TYPING_TICK);
        if (stopped()) return;
        if (failing && written >= FAILS_AFTER) {
          finish(id, FAILED);
          return;
        }
        send(id, { type: 'text', text: event.text.slice(written, written + CHARACTERS_PER_TICK) });
      }
    }
    finish(id, DONE);
  };

  const ask = (text: string) => {
    nextId.current += 1;
    const id = nextId.current;
    setMessages((before) => [...before, { id, role: 'user', text, answer: noAnswer }]);
    void write();
  };

  const stop = () => finish(nextId.current, DONE);

  /** Drops the last answer and writes it again. */
  const regenerate = () => {
    setMessages((before) => before.slice(0, -1));
    void write();
  };

  return { messages, busy, ask, stop, regenerate };
}

/** What "Copy" puts on the clipboard. */
export function textOf(message: AssistantDemoMessage) {
  return answerText(message.answer);
}
