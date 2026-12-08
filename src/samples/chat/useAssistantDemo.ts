import { answerText, type Answer } from '@/chat/answer';
import { useConversation, type ConversationTurn } from '@/chat/useConversation';
import {
  brokenAnswer,
  finishedAnswer,
  plainScript,
  playEvents,
  scriptEvents,
  toolScript,
} from './assistantScript';
import type { TranslateStoryText } from '@/storybook/storyLocale';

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
  let script = plainScript;
  if (tools) script = toolScript;
  const events = scriptEvents(script, t);

  // What the conversation opens with. Only read when the story first draws.
  const first: AssistantDemoMessage[] = [];
  if (answered) {
    let answer = finishedAnswer(events);
    if (failing) answer = brokenAnswer(events);
    first.push({ id: 1, role: 'user', text: t('How do I apply?'), answer: noAnswer });
    first.push({ id: 2, role: 'assistant', text: '', answer });
  }

  const { turns, busy, ask, stop, regenerate } = useConversation({
    send: playEvents(events, failing),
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
