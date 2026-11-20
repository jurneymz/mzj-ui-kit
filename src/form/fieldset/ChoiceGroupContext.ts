import { createContext, useContext } from 'react';

export type ChoiceSize = 'sm' | 'md' | 'lg';

export interface GroupContextValue {
  invalid: boolean;
  size: ChoiceSize;
  /** Set by RadioGroup only. */
  radio?: { name: string; value: string | undefined; select: (value: string) => void };
}

/** What a `Checkbox` or `Radio` sees when it stands alone, so it never has to check for a group. */
const noGroup: GroupContextValue = { invalid: false, size: 'md', radio: undefined };

export const GroupContext = createContext<GroupContextValue>(noGroup);

/**
 * Size, error state and radio wiring for a `Checkbox` or `Radio`.
 * The control's own props win; anything it leaves out comes from the group around it.
 */
export function useChoiceGroup(own: { size?: ChoiceSize; invalid?: boolean }) {
  const group = useContext(GroupContext);
  return {
    size: own.size ?? group.size,
    invalid: own.invalid ?? group.invalid,
    radio: group.radio,
  };
}
