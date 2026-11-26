import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { DeleteIcon, EditIcon, PrinterIcon } from '../icons';
import { useStoryText } from '../storybook/storyLocale';
import * as st from '../storybook/story.css';
import { ActionMenu } from './ActionMenu';

interface ExampleProps {
  /** Start with the menu open. */
  defaultOpen?: boolean;
}

/**
 * A button that opens the actions for one thing. Arrow keys move, Enter chooses, Esc closes and the
 * focus goes back to the button. An action that cannot be taken back is marked `danger`, and should
 * still ask before it does anything.
 */
function Example({ defaultOpen = false }: ExampleProps) {
  const t = useStoryText();
  const [chosen, setChosen] = useState('');

  return (
    <div className={st.menuStage}>
      <ActionMenu
        label={t('Actions for the application')}
        defaultOpen={defaultOpen}
        items={[
          { id: 'rename', label: t('Rename'), icon: <EditIcon /> },
          { id: 'print', label: t('Print'), icon: <PrinterIcon /> },
          { id: 'withdraw', label: t('Withdraw'), icon: <DeleteIcon />, danger: true },
        ]}
        onSelect={setChosen}
      />
      <p role="status" className={st.answerText}>
        {chosen && t('Chosen: ') + chosen}
      </p>
    </div>
  );
}

const meta = {
  title: 'Parts/Overlays/ActionMenu',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { defaultOpen: true } };
