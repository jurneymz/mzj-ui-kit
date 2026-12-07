import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './Message.css';

export type MessageActionsProps = ComponentPropsWithoutRef<'div'>;

/**
 * A row of icon buttons under a message: copy, write again. Put it in the `footer` of a `Message`.
 * An icon button is a 44px circle with a 24px icon in it; the row is moved out by the difference,
 * so the first icon, not the edge of its circle, lines up with the text above.
 */
export function MessageActions({ className, ...rest }: MessageActionsProps) {
  return <div className={cx(s.actions, className)} {...rest} />;
}
