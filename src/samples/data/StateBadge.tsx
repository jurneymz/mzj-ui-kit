import { Badge } from '@/badge/Badge';
import { T } from '@/storybook/T';

export interface StateBadgeProps {
  state: 'review' | 'done';
}

/** The state of an application in the sample table. */
export function StateBadge({ state }: StateBadgeProps) {
  if (state === 'done') {
    return (
      <Badge tone="success">
        <T>Done</T>
      </Badge>
    );
  }
  return (
    <Badge tone="info">
      <T>In review</T>
    </Badge>
  );
}
