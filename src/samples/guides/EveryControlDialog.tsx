import { useState } from 'react';
import { Button } from '@/button/Button';
import { Dialog } from '@/dialog/Dialog';
import { DialogClose } from '@/dialog/DialogClose';
import { DialogContent } from '@/dialog/DialogContent';
import { DialogHeader } from '@/dialog/DialogHeader';
import { DialogTitle } from '@/dialog/DialogTitle';
import { EveryControlForm } from './EveryControlForm';
import { T } from '@/storybook/T';

/** Story helper: the form of `EveryControlForm` in a dialog that starts open. */
export function EveryControlDialog() {
  const [open, setOpen] = useState(true);
  const handleOpen = () => setOpen(true);
  const handleClose = () => setOpen(false);

  return (
    <>
      <Button variant="outline" onClick={handleOpen}>
        <T>Open dialog</T>
      </Button>
      <Dialog open={open} onClose={handleClose}>
        <DialogClose />
        <DialogHeader>
          <DialogTitle>
            <T>Preferred date</T>
          </DialogTitle>
        </DialogHeader>
        <DialogContent>
          <EveryControlForm />
        </DialogContent>
      </Dialog>
    </>
  );
}
