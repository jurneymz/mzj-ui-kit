import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { Dialog } from './Dialog';
import { DialogClose } from './DialogClose';
import { DialogDescription } from './DialogDescription';
import { DialogTitle } from './DialogTitle';
import { T } from '../storybook/T';

function Example({ startOpen = false }: { startOpen?: boolean }) {
  const [open, setOpen] = useState(startOpen);
  return (
    <>
      <Button variant="outline" onClick={() => setOpen(true)}>
        <T>Open dialog</T>
      </Button>
      <Dialog open={open} onClose={() => setOpen(false)}>
        <DialogClose />
        <div style={{ padding: '16px 56px 8px 16px' }}>
          <DialogTitle>
            <T>Save your changes?</T>
          </DialogTitle>
          <DialogDescription>
            <T>If you close without saving, what you entered is lost.</T>
          </DialogDescription>
        </div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'flex-end', padding: 16 }}>
          <Button variant="text" onClick={() => setOpen(false)}>
            <T>Cancel</T>
          </Button>
          <Button onClick={() => setOpen(false)}>Save</Button>
        </div>
      </Dialog>
    </>
  );
}

const meta = {
  title: 'Parts/Dialog',
  component: Example,
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story) => (
      <div style={{ minHeight: 420, padding: 16 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { startOpen: true }, tags: ['!autodocs'] };
