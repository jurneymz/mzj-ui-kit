import { useId, type ReactNode } from 'react';
import { VisuallyHidden } from '../theme/VisuallyHidden';
import * as s from './ShareTargetList.css';

export interface ShareTarget {
  id: string;
  label: string;
  /** Where the link is sent, for example a mailto: or share URL. */
  href: string;
  /** Any node. Pass an icon from `mzj-ui-kit/icons`, or the service's own logo where its brand rules allow. */
  icon: ReactNode;
}

export interface ShareTargetListProps {
  heading: string;
  /** Heading level of `heading`. Pick the one that fits the surrounding outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  targets: ShareTarget[];
  /** Read out after each label, because the links open a new tab. */
  newTabLabel?: string;
}

/** Labelled section with a list of destinations. Each one is a real link with a visible label. */
export function ShareTargetList({
  heading,
  headingLevel = 3,
  targets,
  newTabLabel = '(opens in a new tab)',
}: ShareTargetListProps) {
  const headingId = useId();
  const Heading = `h${headingLevel}` as const;
  return (
    <section className={s.group} aria-labelledby={headingId}>
      <Heading id={headingId} className={s.heading}>
        {heading}
      </Heading>
      <ul className={s.list}>
        {targets.map((target) => (
          <li key={target.id}>
            <a className={s.target} href={target.href} target="_blank" rel="noopener noreferrer">
              <span className={s.tile} aria-hidden="true">
                {target.icon}
              </span>
              <span>
                {target.label}
                <VisuallyHidden> {newTabLabel}</VisuallyHidden>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
