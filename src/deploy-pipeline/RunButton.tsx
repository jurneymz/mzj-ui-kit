import { Button } from '../button/Button';
import { PlayArrowIcon, UpdateIcon } from '../icons';
import type { RunStatus } from './types';

/** The footer button: busy while running, "Deploy" before the first run, "Re-deploy" after it. */
export function RunButton({
  status,
  currentLabel,
  onStart,
}: {
  status: RunStatus;
  currentLabel: string;
  onStart: () => void;
}) {
  if (status === 'running') {
    return (
      <Button size="sm" busy>
        {currentLabel}...
      </Button>
    );
  }
  if (status === 'idle') {
    return (
      <Button size="sm" icon={<PlayArrowIcon size={16} />} onClick={onStart}>
        Deploy
      </Button>
    );
  }
  return (
    <Button size="sm" icon={<UpdateIcon size={16} />} onClick={onStart}>
      Re-deploy
    </Button>
  );
}
