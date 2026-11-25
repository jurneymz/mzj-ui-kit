import { Badge } from '../badge/Badge';
import { T } from './T';

/** The state of an application in the sample table. */
export function StateBadge({ state }: { state: 'review' | 'done' }) {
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
