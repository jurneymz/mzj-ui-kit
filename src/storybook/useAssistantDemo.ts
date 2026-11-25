import { useEffect, useRef, useState } from 'react';
import type { TranslateStoryText } from './storyLocale';

export interface AssistantDemoMessage {
  id: number;
  role: 'user' | 'assistant';
  text: string;
  /** The search the assistant runs before it answers. Only its answers have one. */
  tool?: 'running' | 'done';
  /** The answer is complete (or was stopped). */
  done: boolean;
  failed: boolean;
}

export interface AssistantDemoOptions {
  /** Start with one question already answered. */
  answered?: boolean;
  /** The next answer fails, to show the error state. */
  failing?: boolean;
}

/**
 * A made-up assistant for the Assistant story. It "searches" for a moment (a tool call), then the
 * answer arrives a few characters at a time. It can be stopped, and asked for again. No model is called: the answer is a canned text.
 */
export function useAssistantDemo(
  t: TranslateStoryText,
  { answered, failing }: AssistantDemoOptions,
) {
  const answer = t(
    'You can apply online. Prepare an identity document and your bank account details, then fill in the form. It takes about 10 minutes.',
  );
  const first: AssistantDemoMessage[] = answered
    ? [
        { id: 1, role: 'user', text: t('How do I apply?'), done: true, failed: false },
        // In the failing story the first answer has already broken off, so the error shows at once.
        failing
          ? {
              id: 2,
              role: 'assistant',
              tool: 'done',
              text: answer.slice(0, 12),
              done: true,
              failed: true,
            }
          : { id: 2, role: 'assistant', tool: 'done', text: answer, done: true, failed: false },
      ]
    : [];

  const [messages, setMessages] = useState(first);
  const [busy, setBusy] = useState(false);
  const pause = useRef<ReturnType<typeof setTimeout>>(undefined);
  const timer = useRef<ReturnType<typeof setInterval>>(undefined);
  const nextId = useRef(first.length);

  useEffect(
    () => () => {
      clearTimeout(pause.current);
      clearInterval(timer.current);
    },
    [],
  );

  const finish = (id: number, failed: boolean) => {
    clearTimeout(pause.current);
    clearInterval(timer.current);
    setBusy(false);
    setMessages((before) =>
      before.map((message) =>
        message.id === id ? { ...message, tool: 'done', done: true, failed } : message,
      ),
    );
  };

  const change = (id: number, changes: Partial<AssistantDemoMessage>) => {
    setMessages((before) =>
      before.map((message) => (message.id === id ? { ...message, ...changes } : message)),
    );
  };

  /** A new assistant message: first the tool runs for a moment, then the answer is written. */
  const write = () => {
    nextId.current += 1;
    const id = nextId.current;
    setMessages((before) => [
      ...before,
      { id, role: 'assistant', tool: 'running', text: '', done: false, failed: false },
    ]);
    setBusy(true);

    clearTimeout(pause.current);
    pause.current = setTimeout(() => {
      change(id, { tool: 'done' });
      let written = 0;
      // A few characters every 40ms.
      timer.current = setInterval(() => {
        written += 3;
        if (failing && written > 12) {
          finish(id, true);
          return;
        }
        change(id, { text: answer.slice(0, written) });
        if (written >= answer.length) finish(id, false);
      }, 40);
    }, 900);
  };

  const ask = (text: string) => {
    nextId.current += 1;
    const id = nextId.current;
    setMessages((before) => [...before, { id, role: 'user', text, done: true, failed: false }]);
    write();
  };

  const stop = () => finish(nextId.current, false);

  /** Drops the last answer and writes it again. */
  const regenerate = () => {
    setMessages((before) => before.slice(0, -1));
    write();
  };

  return { messages, busy, ask, stop, regenerate };
}
