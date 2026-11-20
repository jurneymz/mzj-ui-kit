import { createContext } from 'react';

export type Part = 'description' | 'error';

export interface FieldContextValue {
  /** Undefined outside a `Field`. */
  controlId: string | undefined;
  descriptionId: string | undefined;
  errorId: string | undefined;
  has: Record<Part, boolean>;
  invalid: boolean;
  required: boolean;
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
  register: () => () => undefined,
};

export const FieldContext = createContext<FieldContextValue>(noField);
