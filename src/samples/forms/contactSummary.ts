import type { SummaryItem } from '@/summary-list/SummaryList';
import type { StoryText } from '@/storybook/storyDictionary';
import type { TranslateStoryText } from '@/storybook/storyLocale';

/** The answers of the contact form examples that are worth checking before sending. */
export interface ContactAnswers {
  name: string;
  email: string;
  topic: string;
  reply: string;
}

const topics: Record<string, StoryText> = {
  billing: 'Billing',
  account: 'Account',
  other: 'Something else',
};
const replies: Record<string, StoryText> = { email: 'Email', phone: 'Phone' };

/** The answers as rows for `SummaryList`, in the language of the story (`t` is `useStoryText()`). */
export function contactSummary(answers: ContactAnswers, t: TranslateStoryText): SummaryItem[] {
  return [
    { label: t('Name'), value: answers.name },
    { label: t('Email address'), value: answers.email },
    { label: t('Topic'), value: t(topics[answers.topic]) },
    { label: t('How should we reply?'), value: t(replies[answers.reply]) },
  ];
}
