import { forwardRef, type ComponentPropsWithoutRef } from 'react';
import { isMarkedDisabled } from '../../hooks/markedDisabled';
import { cx } from '../../theme/cx';
import { control, textarea } from '../control.css';
import { useFieldControl } from '../field/useFieldControl';
import { useMergedRefs } from '../../hooks/useMergedRefs';

export type TextareaSize = 'lg' | 'md' | 'sm';

/** How many lines of text each size shows before it scrolls. */
const rowsBySize: Record<TextareaSize, number> = { sm: 2, md: 4, lg: 8 };

export interface TextareaProps extends Omit<ComponentPropsWithoutRef<'textarea'>, 'placeholder'> {
  /**
   * Height, in lines of text: sm 2, md 4 (default), lg 8.
   * Pick it by how much you expect people to write. `rows` sets an exact number instead.
   */
  size?: TextareaSize;
  /** Let the user drag it taller. Off by default, so the layout stays as designed. */
  resizable?: boolean;
  /** Error styling without a `FormField`. Inside one, the field decides. */
  invalid?: boolean;
  /** Not used in DADS. Put examples in the field description instead. */
  placeholder?: never;
}

/** Multi-line text input. Longer text scrolls inside it. */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { size = 'md', resizable = false, rows, invalid, className, readOnly, ...rest },
  ref,
) {
  const { fieldRef, ...props } = useFieldControl(rest, invalid);
  const mergedRef = useMergedRefs(ref, fieldRef);
  const resize = resizable ? textarea.resizable : textarea.fixed;
  return (
    <textarea
      ref={mergedRef}
      rows={rows ?? rowsBySize[size]}
      className={cx(control(), resize, className)}
      readOnly={isMarkedDisabled(props['aria-disabled']) || readOnly}
      {...props}
    />
  );
});
