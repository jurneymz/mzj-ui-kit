import { useEffect } from 'react';
import { Button } from '@/button/Button';
import { useStoryText } from '@/storybook/storyLocale';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';
import { useToast } from '@/toast/ToastContext';

export interface ToastDemoProps {
  startShown?: boolean;
  /** Milliseconds until a toast closes itself. Default: 6000. */
  duration?: number;
}

/** Story helper: buttons that show a toast. `startShown` shows one that stays, for the checks. */
export function ToastDemo({ startShown = false, duration }: ToastDemoProps) {
  const toast = useToast();
  const t = useStoryText();

  const handleSave = () => toast({ message: t('Saved.'), duration });
  const handleFail = () => toast({ tone: 'error', message: t('The file could not be saved') });

  useEffect(() => {
    if (startShown) toast({ message: t('Saved.'), duration: 0 });
  }, [startShown, toast, t]);

  return (
    <div className={st.buttons}>
      <Button onClick={handleSave}>
        <T>Save</T>
      </Button>
      <Button variant="outline" onClick={handleFail}>
        <T>Fail to save</T>
      </Button>
    </div>
  );
}
