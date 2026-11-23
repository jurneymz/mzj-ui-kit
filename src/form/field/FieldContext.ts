import { createContext } from 'react';

export type Part = 'description' | 'error';

/** A change or blur handler of any element. The event type differs per control, so it is left open here. */
export type ControlHandler = (event: any) => unknown;

/** What a form library needs on the control, e.g. the result of React Hook Form's `register(name)`. */
export interface ControlProps {
  name?: string;
  onChange?: ControlHandler;
  onBlur?: ControlHandler;
  /** Receives the control's element, so the library can read its value and focus it. */
  ref?: (element: HTMLElement | null) => void;
}

export interface FieldContextValue {
  /** Undefined outside a `Field`. */
  controlId: string | undefined;
  descriptionId: string | undefined;
  errorId: string | undefined;
  has: Record<Part, boolean>;
  invalid: boolean;
  required: boolean;
  /** Handed to the control by `useFieldControl`. Undefined when no form library is involved. */
  controlProps: ControlProps | undefined;
  register: (part: Part) => () => void;
}

/**
 * What a control sees when it is not inside a `Field`. Having a complete value here means
 * the code below never has to ask "is there a field?" before reading from it.
 */
const noField: FieldContextValue = {
  controlId: undefined,
  descriptionId: undefined,
  errorId: undefined,
  has: { description: false, error: false },
  invalid: false,
  required: false,
  controlProps: undefined,
  register: () => () => undefined,
};

export const FieldContext = createContext<FieldContextValue>(noField);
