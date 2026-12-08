import { applyAnswerEvent, emptyAnswer, type Answer, type AnswerEvent } from '@/chat/answer';
import type { SendQuestion } from '@/chat/useConversation';
import type { StoryText } from '@/storybook/storyDictionary';
import type { TranslateStoryText } from '@/storybook/storyLocale';

/** What the made-up assistant does, in order. Text is written out a few characters at a time. */
export type Step =
  { kind: 'text'; text: StoryText } | { kind: 'tool'; name: StoryText; detail: StoryText };

const ANSWER: StoryText =
  'You can apply online. Prepare an identity document and your bank account details, then fill in the form. It takes about 10 minutes.';

export const plainScript: Step[] = [{ kind: 'text', text: ANSWER }];
export const toolScript: Step[] = [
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

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/** The events of a whole script, as a backend would send them. */
export function scriptEvents(script: Step[], t: TranslateStoryText): AnswerEvent[] {
  const events: AnswerEvent[] = [];
  let afterText = false;
  script.forEach((step, index) => {
    const id = String(index);
    if (step.kind === 'tool') {
      events.push({ type: 'toolStart', id, name: t(step.name), detail: t(step.detail) });
      events.push({ type: 'toolEnd', id });
      afterText = false;
      return;
    }
    // Two texts in a row are two paragraphs.
    let text = t(step.text);
    if (afterText) text = PARAGRAPH + text;
    events.push({ type: 'text', text });
    afterText = true;
  });
  return events;
}

const answerOf = (events: AnswerEvent[]) => events.reduce(applyAnswerEvent, emptyAnswer);

/** The answer as it looks when all of it has been written. */
export function finishedAnswer(events: AnswerEvent[]): Answer {
  return answerOf([...events, DONE]);
}

/** The answer as it looks in the failing story: the first words, then broken off. */
export function brokenAnswer(events: AnswerEvent[]): Answer {
  const firstText = events.find((event) => event.type === 'text');
  if (firstText === undefined) return answerOf([FAILED]);
  if (firstText.type !== 'text') return answerOf([FAILED]);
  const start: AnswerEvent = { type: 'text', text: firstText.text.slice(0, FAILS_AFTER) };
  return answerOf([start, FAILED]);
}

/**
 * The made-up backend: plays the events, text a few characters at a time, until it is stopped.
 * With `failing` the connection breaks after a few words, as a request to a backend would.
 */
export function playEvents(events: AnswerEvent[], failing: boolean): SendQuestion {
  return async (_question, emit, signal) => {
    await wait(THINKING_TIME);
    for (const event of events) {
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

      for (let written = 0; written < event.text.length; written += CHARACTERS_PER_TICK) {
        await wait(TYPING_TICK);
        if (signal.aborted) return;
        const breaksNow = failing && written >= FAILS_AFTER;
        if (breaksNow) throw new Error('The connection was lost');
        emit({ type: 'text', text: event.text.slice(written, written + CHARACTERS_PER_TICK) });
      }
    }
  };
}
