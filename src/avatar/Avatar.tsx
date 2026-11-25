import type { ReactNode } from 'react';
import { cx } from '../theme/cx';
import * as s from './Avatar.css';

export interface AvatarProps {
  /** Whose it is. The first character is shown when there is no `icon`. */
  name: string;
  /** Shown in place of the first character: an icon for a team, a bot, a service. */
  icon?: ReactNode;
  /** `sm` 24px, `md` 32px (default), `lg` 40px. */
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

/**
 * A round mark for a person or a service. It is decoration: put the name next to it as text,
 * which is what screen readers read.
 */
export function Avatar({ name, icon, size = 'md', className }: AvatarProps) {
  // Array.from keeps a character made of two code units (an emoji, some kanji) in one piece.
  const initial = Array.from(name.trim())[0] ?? '';
  return (
    <span className={cx(s.root[size], className)} aria-hidden>
      {icon ?? initial}
    </span>
  );
}
