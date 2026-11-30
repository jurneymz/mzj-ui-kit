import { Button } from '../button/Button';
import { PlayArrowFillIcon, UpdateIcon } from '../icons';
import type { RunStatus } from './types';
import { useMessages } from '../locale/LocaleContext';

export interface RunButtonProps {
  status: RunStatus;
  currentLabel: string;
  onStart: () => void;
}

/** The footer button: busy while running, "Deploy" before the first run, "Re-deploy" after it. */
export function RunButton({ status, currentLabel, onStart }: RunButtonProps) {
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
      <Button size="sm" icon={<PlayArrowFillIcon />} onClick={onStart}>
        {pipeline.deploy}
      </Button>
    );
  }
  return (
    <Button size="sm" icon={<UpdateIcon />} onClick={onStart}>
      {pipeline.redeploy}
    </Button>
  );
}
