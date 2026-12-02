import { useId, type ReactNode } from 'react';
import { useMessages } from '../locale/LocaleContext';
import * as s from './ConversationList.css';
import type { ConversationPeriod } from './conversationGroups';

export interface ConversationGroupProps {
  /** Names the group "Today", "Yesterday", "Last 7 days" or "Earlier" in the current language. */
  period?: ConversationPeriod;
  /** A name of your own instead: "Pinned", a project. */
  label?: ReactNode;
  /** `ConversationItem`s. */
  children: ReactNode;
}

/** The conversations of one period, under its name. */
export function ConversationGroup({ period, label, children }: ConversationGroupProps) {
  const { conversationList } = useMessages();
  const labelId = useId();

  let name = label;
  if (name === undefined) {
    if (period) name = conversationList[period];
  }

  return (
    <section aria-labelledby={labelId}>
      <h3 id={labelId} className={s.groupLabel}>
        {name}
      </h3>
      <ul className={s.group}>{children}</ul>
    </section>
  );
}
