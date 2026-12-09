import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/button/Button';
import { Dialog } from './Dialog';
import { DialogActions } from './DialogActions';
import { DialogClose } from './DialogClose';
import { DialogDescription } from './DialogDescription';
import { DialogHeader } from './DialogHeader';
import { DialogTitle } from './DialogTitle';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';

interface ExampleProps {
  startOpen?: boolean;
}

function Example({ startOpen = false }: ExampleProps) {
  const [open, setOpen] = useState(startOpen);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <T>Open dialog</T>
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogClose />
        <DialogHeader>
          <DialogTitle>
            <T>Save your changes?</T>
          </DialogTitle>
          <DialogDescription>
            <T>If you close without saving, what you entered is lost.</T>
          </DialogDescription>
        </DialogHeader>
        <DialogActions>
          <Button variant="text" onClick={() => setOpen(false)}>
            <T>Cancel</T>
          </Button>
          <Button onClick={() => setOpen(false)}>Save</Button>
        </DialogActions>
      </Dialog>
    </>
  );
}

const meta = {
  title: 'Parts/Overlays/Dialog',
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
