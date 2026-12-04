import {
  answerText,
  applyAnswerEvent,
  emptyAnswer,
  type Answer,
  type AnswerEvent,
} from '../chat/answer';
import { useConversation, type ConversationTurn, type SendQuestion } from '../chat/useConversation';
import type { StoryText } from './storyDictionary';
import type { TranslateStoryText } from './storyLocale';

/** A turn of the demo is a turn of the library: the stories show what an app would have. */
export type AssistantDemoMessage = ConversationTurn;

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
 * A made-up assistant for the Assistant stories, on the `useConversation` of the library. The only
 * made-up part is `send`: no model is called, it plays a script.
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
    if (firstText?.type === 'text') {
      broken.push({ type: 'text', text: firstText.text.slice(0, FAILS_AFTER) });
    }
    return [...broken, FAILED].reduce(applyAnswerEvent, emptyAnswer);
  };

  const first: AssistantDemoMessage[] = answered
    ? [
        { id: 1, role: 'user', text: t('How do I apply?'), answer: noAnswer },
        { id: 2, role: 'assistant', text: '', answer: finishedAnswer() },
      ]
    : [];

  /** The made-up backend: plays the script, a few characters at a time, until it is stopped. */
  const play: SendQuestion = async (_question, emit, signal) => {
    const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

    await wait(THINKING_TIME);
    for (const event of scriptEvents()) {
      if (signal.aborted) return;
      if (event.type === 'toolStart') {
        emit(event);
        await wait(TOOL_TIME);
        continue;
      }
      if (event.type !== 'text') {
        emit(event);
        continue;
      }

      // Text arrives a few characters at a time.
      for (let written = 0; written < event.text.length; written += CHARACTERS_PER_TICK) {
        await wait(TYPING_TICK);
        if (signal.aborted) return;
        // In the failing story the connection breaks, as a request to a backend would.
        if (failing) {
          if (written >= FAILS_AFTER) throw new Error('The connection was lost');
        }
        emit({ type: 'text', text: event.text.slice(written, written + CHARACTERS_PER_TICK) });
      }
    }
  };

  const { turns, busy, ask, stop, regenerate } = useConversation({
    send: play,
    initialTurns: first,
  });

  return { messages: turns, busy, ask, stop, regenerate };
}

/**
 * Puts the text of an answer on the clipboard. Defined here, not in a screen, so it is the same
 * function on every render and a turn that gets it is not drawn again because of it.
 */
export function copyAnswer(message: AssistantDemoMessage) {
  void navigator.clipboard?.writeText(textOf(message));
}

/** What "Copy" puts on the clipboard. */
export function textOf(message: AssistantDemoMessage) {
  return answerText(message.answer);
}
