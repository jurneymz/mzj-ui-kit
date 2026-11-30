import type { Meta, StoryObj } from '@storybook/react-vite';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { Tabs } from './Tabs';

interface ExampleProps {
  /** The tab that shows first. */
  defaultValue?: string;
}

/**
 * Views of the same thing, one at a time. Left and Right move between the tabs, Home and End go to
 * the ends, Tab moves on into the panel. The chosen tab has a bar, bold text and no line under it.
 */
function Example({ defaultValue }: ExampleProps) {
  const t = useStoryText();

  return (
    <div className={st.article}>
      <Tabs
        label={t('Application details')}
        defaultValue={defaultValue}
        items={[
          { id: 'details', label: t('Details'), content: <T>Subsidy for small businesses.</T> },
          { id: 'history', label: t('History'), content: <T>Application received</T> },
          { id: 'files', label: t('Files'), content: <T>No files yet.</T> },
        ]}
      />
    </div>
  );
}

const meta = {
  title: 'Parts/Navigation/Tabs',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const First: Story = {};
export const Second: Story = { args: { defaultValue: 'history' } };
