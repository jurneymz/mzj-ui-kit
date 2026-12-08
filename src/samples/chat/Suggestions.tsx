import { Button } from '@/button/Button';
import type { StoryText } from '@/storybook/storyDictionary';
import { useStoryText } from '@/storybook/storyLocale';
import * as st from '@/storybook/story.css';

const questions: StoryText[] = [
  'How do I apply?',
  'What documents do I need?',
  'How long does it take?',
];

export interface SuggestionsProps {
  onAsk: (question: string) => void;
}

/** Questions to start from, shown while the conversation is empty. Pressing one asks it. */
export function Suggestions({ onAsk }: SuggestionsProps) {
  const t = useStoryText();
  return (
    <div className={st.buttons}>
      {questions.map((question) => (
        <Button key={question} variant="outline" size="sm" onClick={() => onAsk(t(question))}>
          {t(question)}
        </Button>
      ))}
    </div>
  );
}
