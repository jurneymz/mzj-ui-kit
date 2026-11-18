import type { ReactNode } from 'react';
import { PlayIcon } from './icons';
import * as s from './ReadyPanel.css';

/** Idle-state message: icon tile, title and one line of description. */
export function ReadyPanel({ title, description, icon = <PlayIcon /> }: { title: string; description?: string; icon?: ReactNode }) {
  return (
    <div className={s.ready}>
      <span className={s.tile} aria-hidden="true">{icon}</span>
      <div>
        <p className={s.title}>{title}</p>
        {description && <p className={s.description}>{description}</p>}
      </div>
    </div>
  );
}
