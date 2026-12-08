import { useState } from 'react';
import type { StoryText } from '@/storybook/storyDictionary';
import type { TranslateStoryText } from '@/storybook/storyLocale';

export interface DemoConversation {
  id: string;
  title: string;
  updatedAt: string;
}

/** The day the stories pretend it is, so the groups never change. */
export const DEMO_TODAY = new Date(2026, 2, 14, 10, 0);

const SAMPLES: { id: string; title: StoryText; updatedAt: string }[] = [
  { id: 'c1', title: 'How to apply online', updatedAt: '2026-03-14T09:20:00' },
  { id: 'c2', title: 'Fee for a standard application', updatedAt: '2026-03-14T08:05:00' },
  {
    id: 'c3',
    title: 'Documents needed for the subsidy for small businesses and where to send them',
    updatedAt: '2026-03-13T16:40:00',
  },
  { id: 'c4', title: 'Changing the bank account', updatedAt: '2026-03-10T11:00:00' },
  { id: 'c5', title: 'Deadline for the annual report', updatedAt: '2026-02-20T14:30:00' },
];

/** Made-up conversations for the stories: choose one, rename it, delete it, start a new one. */
export function useConversationsDemo(t: TranslateStoryText) {
  const [conversations, setConversations] = useState<DemoConversation[]>(() =>
    SAMPLES.map((sample) => ({ ...sample, title: t(sample.title) })),
  );
  const [currentId, setCurrentId] = useState('c1');

  const current = conversations.find((conversation) => conversation.id === currentId);

  const select = (id: string) => setCurrentId(id);
  const startNew = () => setCurrentId('');
  const rename = (id: string, title: string) => {
    setConversations((before) =>
      before.map((conversation) => {
        if (conversation.id !== id) return conversation;
        return { ...conversation, title };
      }),
    );
  };
  const remove = (id: string) => {
    setConversations((before) => before.filter((conversation) => conversation.id !== id));
    if (id === currentId) setCurrentId('');
  };

  return { conversations, current, currentId, select, startNew, rename, remove };
}
