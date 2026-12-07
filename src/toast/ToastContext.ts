import { createContext, useContext, type ReactNode } from 'react';
import type { Tone } from '../tone/tone';

export interface ToastOptions {
  message: ReactNode;
  /** Default: `success`. */
  tone?: Tone;
  /** Milliseconds until it closes itself. Default: 6000. `0` keeps it until it is closed by hand. */
  duration?: number;
}

/** Where toasts show: centred at the top of the screen, or at the bottom. */
export type ToastPlacement = 'top' | 'bottom';

/** Shows a toast. */
export type ShowToast = (options: ToastOptions) => void;

export const ToastContext = createContext<ShowToast | null>(null);

/**
 * ```tsx
 * const toast = useToast();
 * toast({ message: 'Saved.' });
 * ```
 */
export function useToast(): ShowToast {
  const show = useContext(ToastContext);
  if (!show) throw new Error('useToast must be used inside <ToastProvider>');
  return show;
}
