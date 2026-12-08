import type { Meta, StoryObj } from '@storybook/react-vite';
import { contactSummary } from '../storybook/forms/contactSummary';
import { useStoryText } from '../storybook/storyLocale';
import * as st from '../storybook/story.css';
import { SummaryList } from './SummaryList';

function Example() {
  const t = useStoryText();
  const answers = {
    name: 'Hana Tanaka',
    email: 'hana@example.com',
    topic: 'billing',
    reply: 'email',
  };
  return (
    <div className={st.narrow}>
      <SummaryList items={contactSummary(answers, t)} />
    </div>
  );
}

/** What was entered, shown back as label and value pairs. Used inside `ConfirmDialog` before sending. */
const meta = {
  title: 'Parts/Data/SummaryList',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
