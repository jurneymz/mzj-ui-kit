import { useId, useMemo, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { cx } from '@/theme/cx';
import { joinIds } from '@/hooks/refs';
import { FieldDescription } from '@/form/field/FieldDescription';
import { FieldError } from '@/form/field/FieldError';
import { RequiredMark } from '@/form/field/RequiredMark';
import * as s from './Fieldset.css';
import { type ChoiceSize, GroupContext, type GroupContextValue } from './ChoiceGroupContext';

export interface FieldsetProps extends Omit<ComponentPropsWithoutRef<'fieldset'>, 'children'> {
  /** The question the group answers. Read out before each option. */
  legend: ReactNode;
  description?: ReactNode;
  /** Error message for the group as a whole. Marks every option invalid. */
  error?: ReactNode;
  required?: boolean;
  requiredLabel?: ReactNode;
  /** Size of every `Checkbox` and `Radio` inside. */
  size?: ChoiceSize;
  /** Stack the options (default) or lay them in a row that wraps. */
  orientation?: 'vertical' | 'horizontal';
  children: ReactNode;
}

export interface FieldsetBaseProps extends FieldsetProps {
  radio?: GroupContextValue['radio'];
}

export function FieldsetBase({
  legend,
  description,
  error,
  required,
  requiredLabel,
  size = 'md',
  orientation = 'vertical',
  radio,
  className,
  children,
  ...rest
}: FieldsetBaseProps) {
  const id = useId();
  const invalid = Boolean(error);
  const group = useMemo(() => ({ invalid, size, radio }), [invalid, size, radio]);
  const describedBy = joinIds(
    rest['aria-describedby'],
    Boolean(description) && `${id}-description`,
    invalid && `${id}-error`,
  );
  return (
    <fieldset {...rest} className={cx(s.root, className)} aria-describedby={describedBy}>
      <legend className={s.legend}>
        {legend}
        {required && <RequiredMark>{requiredLabel}</RequiredMark>}
      </legend>
      {description && <FieldDescription id={`${id}-description`}>{description}</FieldDescription>}
      <GroupContext.Provider value={group}>
        <div className={s.items[orientation]}>{children}</div>
      </GroupContext.Provider>
      {error && <FieldError id={`${id}-error`}>{error}</FieldError>}
    </fieldset>
  );
}
