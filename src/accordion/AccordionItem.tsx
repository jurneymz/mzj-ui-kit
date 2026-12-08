import {
  useReducer,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type MouseEvent,
  type ReactNode,
  type SyntheticEvent,
} from 'react';
import { useLayoutEffectInBrowser } from '@/hooks/useLayoutEffectInBrowser';
import { ArrowDownIcon } from '@/icons';
import { cx } from '@/theme/cx';
import { enter } from '@/theme/motion.css';
import { useControllableState } from '@/hooks/useControllableState';
import * as s from './Accordion.css';

const countUp = (times: number) => times + 1;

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

  const details = useRef<HTMLDetailsElement>(null);
  const [, drawAgain] = useReducer(countUp, 0);

  // A press asks for the other state; the browser is not left to open it by itself. So an item
  // whose state the app keeps (`open`) shows what the app says, also when the app says no.
  const handlePress = (event: MouseEvent<HTMLElement>) => {
    event.preventDefault();
    setPressed(true);
    setOpen(!isOpen);
  };
  // The browser opens and closes it too ("find in page", another item of the same `name`).
  const handleToggle = (event: SyntheticEvent<HTMLDetailsElement>) => {
    const now = event.currentTarget.open;
    if (now === isOpen) return;
    setOpen(now);
    drawAgain();
  };
  // After the browser changed it: back to what the state says, if the app did not follow.
  useLayoutEffectInBrowser(() => {
    const element = details.current;
    if (!element) return;
    if (element.open !== isOpen) element.open = isOpen;
  });

  return (
    <details
      ref={details}
      className={cx(s.item, className)}
      open={isOpen}
      onToggle={handleToggle}
      {...rest}
    >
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
