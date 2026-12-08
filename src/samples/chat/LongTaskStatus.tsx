import { Banner } from '@/banner/Banner';
import { Button } from '@/button/Button';
import { PlayArrowFillIcon } from '@/icons';
import * as st from '@/storybook/story.css';
import { T } from '@/storybook/T';

export interface LongTaskStatusProps {
  started: boolean;
  done: boolean;
  failed: boolean;
  onStart: () => void;
  onRetry: () => void;
}

/**
 * Above the steps: the button to start, then what to expect while it runs, then the outcome; or
 * what went wrong, with a way to go on.
 */
export function LongTaskStatus({ started, done, failed, onStart, onRetry }: LongTaskStatusProps) {
  if (done) {
    return (
      <Banner tone="success" title={<T>The draft is ready</T>} announce>
        <T>All four steps are done.</T>
      </Banner>
    );
  }

  if (failed) {
    return (
      <Banner tone="error" title={<T>A step could not be finished</T>} announce>
        <T>The steps before it are kept. Try again to go on from here.</T>
        <div className={st.bannerAction}>
          <Button variant="outline" size="sm" onClick={onRetry}>
            <T>Try again</T>
          </Button>
        </div>
      </Banner>
    );
  }

  if (started) {
    return (
      <Banner title={<T>This takes about 15 minutes</T>}>
        <T>You can leave this page. The work goes on, and the result appears here.</T>
      </Banner>
    );
  }

  return (
    <div>
      <Button icon={<PlayArrowFillIcon />} onClick={onStart}>
        <T>Start writing</T>
      </Button>
    </div>
  );
}
