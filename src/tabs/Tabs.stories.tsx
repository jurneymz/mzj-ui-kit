import type { Meta, StoryObj } from '@storybook/react-vite';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { Tabs } from './Tabs';
import type { TabPosition } from './Tabs.css';

interface ExampleProps {
  /** The tab that shows first. */
  defaultValue?: string;
  /** Where the tabs are, seen from the panel. */
  position?: TabPosition;
}

/**
 * Views of the same thing, one at a time. Left and Right move between the tabs, Home and End go to
 * the ends, Tab moves on into the panel. The chosen tab has a bar, bold text and no line toward the
 * panel. The tabs can be above, below, left or right of it.
 */
function Example({ defaultValue, position }: ExampleProps) {
  const t = useStoryText();

  return (
    <div className={st.article}>
      <Tabs
        label={t('Application details')}
        defaultValue={defaultValue}
        position={position}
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
/** In a column the arrow keys are Up and Down. */
export const Left: Story = { args: { position: 'left' } };
export const Right: Story = { args: { position: 'right' } };
export const Bottom: Story = { args: { position: 'bottom' } };
