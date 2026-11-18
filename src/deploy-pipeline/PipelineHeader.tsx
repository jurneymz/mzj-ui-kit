import type { ReactNode } from 'react';
import * as s from './PipelineHeader.css';

export interface PipelineHeaderProps {
  title: string;
  /** Heading level of the title. Pick the one that fits the page outline. */
  headingLevel?: 2 | 3 | 4 | 5 | 6;
  /** Shown next to the title, usually a <RefChip>. */
  meta?: ReactNode;
  /** Shown on the right, usually a <StatusIndicator>. */
  status?: ReactNode;
}

/** Title on the left, status on the right. */
export function PipelineHeader({ title, headingLevel = 2, meta, status }: PipelineHeaderProps) {
  const Heading = `h${headingLevel}` as const;
  return (
    <header className={s.header}>
      <Heading className={s.title}>{title}</Heading>
      {meta}
      <span className={s.spacer} />
      {status}
    </header>
  );
}
