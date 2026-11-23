import { Button } from '../button/Button';
import { PlayArrowIcon, UpdateIcon } from '../icons';
import type { RunStatus } from './types';
import { useMessages } from '../locale/LocaleContext';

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
  const { pipeline } = useMessages();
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
        {pipeline.deploy}
      </Button>
    );
  }
  return (
    <Button size="sm" icon={<UpdateIcon size={16} />} onClick={onStart}>
      {pipeline.redeploy}
    </Button>
  );
}
