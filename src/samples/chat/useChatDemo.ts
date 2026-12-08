import { useEffect, useRef, useState } from 'react';
import type { StoryText } from '@/storybook/storyDictionary';

export interface ChatDemoMessage {
  id: number;
  mine: boolean;
  /** What was typed, or a dictionary key when `canned`. */
  text: string;
  /** A line written for the story, which the story translates. What you type is shown as it is. */
  canned: boolean;
  /** Names of the files sent with it. */
  files: string[];
  time: string;
}

const replies: StoryText[] = [
  'Thanks, I will take a look.',
  'Got it. I will reply by this afternoon.',
];

const firstMessages: ChatDemoMessage[] = [
  {
    id: 1,
    mine: false,
    text: 'Good morning. Is the draft ready?',
    canned: true,
    files: [],
    time: '9:02',
  },
  {
    id: 2,
    mine: true,
    text: 'Almost. I will send it in ten minutes.',
    canned: true,
    files: [],
    time: '9:05',
  },
];

/**
 * A made-up conversation for the Chat story: what you send is added, and the other person
 * "types" for a moment and answers with a canned line.
 */
export function useChatDemo() {
  const [messages, setMessages] = useState(firstMessages);
  const [typing, setTyping] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const nextId = useRef(firstMessages.length);

  useEffect(() => () => clearTimeout(timer.current), []);

  const add = (message: Omit<ChatDemoMessage, 'id' | 'time'>) => {
    nextId.current += 1;
    const id = nextId.current;
    setMessages((before) => [
      ...before,
      { ...message, id, time: `9:${String(id + 4).padStart(2, '0')}` },
    ]);
  };

  const send = (text: string, files: string[]) => {
    add({ mine: true, text, canned: false, files });
    setTyping(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      setTyping(false);
      add({ mine: false, text: replies[nextId.current % replies.length], canned: true, files: [] });
    }, 1200);
  };

  return { messages, typing, send };
}
