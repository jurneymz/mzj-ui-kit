import { Children, useEffect, useRef, type ComponentPropsWithoutRef } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { EntranceScope } from '../theme/EntranceScope';
import * as s from './Message.css';

export interface MessageListProps extends ComponentPropsWithoutRef<'ol'> {
  /** Accessible name of the list. Default: "Messages". */
  label?: string;
  /** Goes to the scrolling region around the list. */
  className?: string;
}

/** How close to the bottom (px) still counts as "reading the newest message". */
const NEAR_BOTTOM = 80;

/**
 * The messages of a conversation, oldest first. Put `Message` elements inside.
 *
 * - Screen readers announce a message when it is added (`role="log"`).
 * - It follows an answer while it is written, unless the person has scrolled up to read older
 *   messages. A new message always scrolls into view: what was just sent is never out of sight.
 * - It can be focused, so the keyboard can scroll it.
 */
export function MessageList({ label, className, children, ...rest }: MessageListProps) {
  const messages = useMessages();
  const list = useRef<HTMLDivElement>(null);
  // Kept up to date while scrolling: was the person at the bottom before the new content arrived?
  const atBottom = useRef(true);

  const handleScroll = () => {
    const box = list.current;
    if (!box) return;
    atBottom.current = box.scrollHeight - box.scrollTop - box.clientHeight < NEAR_BOTTOM;
  };

  // How many messages there were at the last render, to tell a new message from a longer one.
  const count = Children.count(children);
  const countBefore = useRef(count);

  // After every render: new or longer messages have changed the height.
  useEffect(() => {
    const box = list.current;
    if (!box) return;
    // A new message (the person just sent one, or an answer begins) is shown, wherever they
    // had scrolled to. A message that only gets longer leaves them where they are reading.
    if (count > countBefore.current) atBottom.current = true;
    countBefore.current = count;
    if (atBottom.current) box.scrollTop = box.scrollHeight;
  });

  return (
    <div
      ref={list}
      role="log"
      aria-label={label ?? messages.chat.messages}
      // A scrolling region must be reachable by keyboard, which is why it can be focused.
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      tabIndex={0}
      className={cx(s.log, className)}
      onScroll={handleScroll}
    >
      <ol className={s.list} {...rest}>
        {/* The messages that are there when the list opens do not move in; later ones do. */}
        <EntranceScope>{children}</EntranceScope>
      </ol>
    </div>
  );
}
