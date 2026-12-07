import {
  useState,
  type ComponentPropsWithoutRef,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { ArrowDownIcon } from '../icons';
import { cx } from '../theme/cx';
import { enter } from '../theme/motion.css';
import { useControllableState } from '../hooks/useControllableState';
import * as s from './Accordion.css';

export interface AccordionItemProps extends Omit<
  ComponentPropsWithoutRef<'details'>,
  'title' | 'open' | 'onToggle'
> {
  /** The heading that is always shown: the question, the name of the group. */
  title: ReactNode;
  /** What opens under it. */
  children: ReactNode;
  /** Whether it is open, when the app keeps that. Left out, the item keeps it itself. */
  open?: boolean;
  /** Open at first, when the item keeps it itself. */
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** The level of the heading. Default: 3. */
  headingLevel?: 2 | 3 | 4;
}

/**
 * One heading of an `Accordion` and what opens under it, on the browser's own <details>: it works
 * with the keyboard and with "find in page". Give several items the same `name` and opening one
 * closes the others.
 */
export function AccordionItem({
  title,
  children,
  open,
  defaultOpen = false,
  onOpenChange,
  headingLevel = 3,
  className,
  ...rest
}: AccordionItemProps) {
  const [isOpen, setOpen] = useControllableState(open, defaultOpen, onOpenChange);
  // What opens appears when the person opens it, not when the page opens on an open item.
  const [pressed, setPressed] = useState(false);
  const Heading = `h${headingLevel}` as const;

  const handlePress = () => setPressed(true);
  // The browser opens and closes it (a press, "find in page", another item of the same name).
  const handleToggle = (event: SyntheticEvent<HTMLDetailsElement>) => {
    const now = event.currentTarget.open;
    if (now !== isOpen) setOpen(now);
  };

  return (
    <details className={cx(s.item, className)} open={isOpen} onToggle={handleToggle} {...rest}>
      <summary className={s.summary} onClick={handlePress}>
        <span className={s.mark}>
          <ArrowDownIcon size={20} />
        </span>
        <Heading className={s.title}>{title}</Heading>
      </summary>
      <div className={cx(s.content, pressed && enter.fade)}>{children}</div>
    </details>
  );
}
