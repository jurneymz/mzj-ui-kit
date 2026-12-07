import { useCallback, useRef, useState, type ReactNode } from 'react';
import * as s from './Toast.css';
import { ToastContext, type ToastOptions, type ToastPlacement } from './ToastContext';
import { ToastItem } from './ToastItem';
import { EntranceScope } from '../theme/EntranceScope';

interface ShownToast extends ToastOptions {
  id: number;
}

export interface ToastProviderProps {
  /**
   * Where the toasts show. Default: `top`, because the bottom of a screen is where the person
   * types and sends (a chat box, a form's buttons) and a toast there would cover it.
   * `bottom` is for a page whose bottom edge is free.
   */
  placement?: ToastPlacement;
  children: ReactNode;
}

/**
 * Put it once around the app. Anything inside can then call `useToast()`.
 *
 * A toast is for a short result that needs no answer ("Saved.", "Link copied."). It is read aloud,
 * and closes itself. For anything the person must read or act on, use `Banner` or `ConfirmDialog`.
 */
export function ToastProvider({ placement = 'top', children }: ToastProviderProps) {
  const [toasts, setToasts] = useState<ShownToast[]>([]);
  const nextId = useRef(0);

  const show = useCallback((options: ToastOptions) => {
    nextId.current += 1;
    const toast = { ...options, id: nextId.current };
    setToasts((shown) => [...shown, toast]);
  }, []);

  const dismiss = useCallback((id: number) => {
    setToasts((shown) => shown.filter((toast) => toast.id !== id));
  }, []);

  return (
    <ToastContext.Provider value={show}>
      {children}
      {/* Always in the page, so screen readers announce what is added to it. */}
      <div role="status" className={s.region[placement]}>
        <EntranceScope>
          {toasts.map((toast) => (
            <ToastItem key={toast.id} {...toast} placement={placement} onDismiss={dismiss} />
          ))}
        </EntranceScope>
      </div>
    </ToastContext.Provider>
  );
}
