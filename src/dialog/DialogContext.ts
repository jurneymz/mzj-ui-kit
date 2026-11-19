import { createContext, useContext } from 'react';

interface DialogContextValue {
  titleId: string;
  descriptionId: string;
  close: () => void;
}

export const DialogContext = createContext<DialogContextValue | null>(null);

export const useDialog = (part: string) => {
  const ctx = useContext(DialogContext);
  if (!ctx) throw new Error(`<${part}> must be used inside <Dialog>`);
  return ctx;
};
