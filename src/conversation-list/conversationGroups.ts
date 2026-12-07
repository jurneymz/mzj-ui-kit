/** When a conversation was last used, as the list shows it. */
export type ConversationPeriod = 'today' | 'yesterday' | 'lastWeek' | 'earlier';

export interface ConversationGroupOf<T> {
  period: ConversationPeriod;
  items: T[];
}

const PERIODS: ConversationPeriod[] = ['today', 'yesterday', 'lastWeek', 'earlier'];
const DAY = 24 * 60 * 60 * 1000;

function startOfDay(date: Date) {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
}

function periodOf(updatedAt: Date, today: Date): ConversationPeriod {
  const days = Math.round((startOfDay(today) - startOfDay(updatedAt)) / DAY);
  if (days <= 0) return 'today';
  if (days === 1) return 'yesterday';
  if (days <= 7) return 'lastWeek';
  return 'earlier';
}

/**
 * Sorts conversations into "Today", "Yesterday", "Last 7 days" and "Earlier", newest first, and
 * leaves out the periods with nothing in them. `today` is a parameter so that a test, or a server
 * in another time zone, gets the same answer every time.
 */
export function groupConversations<T extends { updatedAt: Date | string }>(
  conversations: readonly T[],
  today: Date,
): ConversationGroupOf<T>[] {
  const time = (item: T) => new Date(item.updatedAt).getTime();
  const newestFirst = [...conversations].sort((one, other) => time(other) - time(one));

  const groups: ConversationGroupOf<T>[] = [];
  for (const period of PERIODS) {
    const items = newestFirst.filter(
      (item) => periodOf(new Date(item.updatedAt), today) === period,
    );
    if (items.length > 0) groups.push({ period, items });
  }
  return groups;
}
