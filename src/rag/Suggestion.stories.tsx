import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DemoSuggestion } from '../storybook/chat/DemoSuggestion';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { CitationMark } from './CitationMark';
import type { SuggestionStatus } from './SuggestionActions';
import { SuggestionList } from './SuggestionList';

interface ExampleProps {
  /** How the first suggestion starts. */
  first?: SuggestionStatus;
}

/**
 * Corrections an assistant suggests, to go through one by one. "Apply" and "Dismiss" give way to
 * what was decided, in a row of the same height, and "Undo" takes it back. The story keeps the
 * state of each one, as an app would (and would change the text when one is applied).
 */
function Example({ first = 'pending' }: ExampleProps) {
  const t = useStoryText();
  const [statuses, setStatuses] = useState<Record<string, SuggestionStatus>>({
    deadline: first,
    fee: 'pending',
  });

  const handleDecide = (id: string, status: SuggestionStatus) => {
    setStatuses((before) => ({ ...before, [id]: status }));
  };

  return (
    <div className={st.article}>
      <SuggestionList>
        <DemoSuggestion
          id="deadline"
          title={t('Deadline')}
          before={t('Please submit the form until Friday.')}
          after={t('Please submit the form by Friday, 14 March.')}
          status={statuses.deadline}
          onDecide={handleDecide}
        >
          <T>The guide asks for the deadline as a date.</T>
          <CitationMark index={1} href="#source-1" />
        </DemoSuggestion>
        <DemoSuggestion
          id="fee"
          title={t('Fee')}
          before={t('The fee is about 300 yen.')}
          after={t('The fee is 300 yen.')}
          status={statuses.fee}
          onDecide={handleDecide}
        >
          <T>The fee table gives the exact amount.</T>
          <CitationMark index={2} href="#source-2" />
        </DemoSuggestion>
      </SuggestionList>
    </div>
  );
}

const meta = {
  title: 'Parts/Chat and AI/Suggestion',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Pending: Story = {};
export const Applied: Story = { args: { first: 'accepted' } };
export const Dismissed: Story = { args: { first: 'dismissed' } };
