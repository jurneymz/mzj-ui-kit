import { useEffect } from 'react';
import { Button } from '../button/Button';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { useToast } from './ToastContext';

export interface ToastDemoProps {
  startShown?: boolean;
}

/** Story helper: buttons that show a toast. `startShown` shows one that stays, for the checks. */
export function ToastDemo({ startShown = false }: ToastDemoProps) {
  const toast = useToast();
  const t = useStoryText();

  const handleSave = () => toast({ message: t('Saved.') });
  const handleFail = () => toast({ tone: 'error', message: t('The file could not be saved') });

  useEffect(() => {
    if (startShown) toast({ message: t('Saved.'), duration: 0 });
    // Once, when the story opens.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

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
