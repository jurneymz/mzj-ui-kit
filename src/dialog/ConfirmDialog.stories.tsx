import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { ConfirmDialog } from './ConfirmDialog';

interface ExampleProps {
  startOpen?: boolean;
}

function Example({ startOpen = false }: ExampleProps) {
  const [open, setOpen] = useState(startOpen);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <Button variant="outline" onClick={handleOpen}>
        <T>Delete file</T>
      </Button>
      <ConfirmDialog
        open={open}
        title={<T>Delete this file?</T>}
        description={<T>A deleted file cannot be restored.</T>}
        confirmLabel={<T>Delete</T>}
        onConfirm={handleClose}
        onCancel={handleClose}
      />
    </>
  );
}

/**
 * Asks before something that cannot be taken back. Name the main button after what it does.
 * With a summary inside, see Examples / Forms / Contact form.
 */
const meta = {
  title: 'Parts/Overlays/ConfirmDialog',
  component: Example,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div className={st.stage}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { startOpen: true }, tags: ['!autodocs'] };
