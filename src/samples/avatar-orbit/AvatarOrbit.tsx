import type { ReactNode } from 'react';
import * as s from './AvatarOrbit.css';

// Ellipse the avatars travel on, in the orbit's own pixel space (width 400 x height 150).
const PATH =
  'M 120 78 C 120 40 190 18 290 22 C 390 26 470 50 470 80 C 470 110 400 128 290 128 C 190 128 120 116 120 78 Z';

export interface AvatarOrbitProps {
  /** Short labels for the travelling circles, usually initials. Photos can be passed as nodes. */
  avatars?: ReactNode[];
  /** Icon in the fixed circle. */
  icon?: ReactNode;
}

/** Decorative header art: circles drifting slowly along a ring. Hidden from assistive technology. */
export function AvatarOrbit({ avatars = ['AR', 'MK', 'JS', 'TN'], icon }: AvatarOrbitProps) {
  return (
    <div className={s.root} aria-hidden="true">
      <svg className={s.ring} viewBox="0 0 400 150" preserveAspectRatio="xMidYMid slice">
        <path className={s.ringPath} d={PATH} />
      </svg>
      {avatars.map((avatar, index) => (
        <span
          key={index}
          className={s.item}
          style={{
            offsetPath: `path('${PATH}')`,
            animationDelay: `${-(60 / avatars.length) * index - 6}s`,
          }}
        >
          {avatar}
        </span>
      ))}
      {icon && <span className={s.center}>{icon}</span>}
    </div>
  );
}
