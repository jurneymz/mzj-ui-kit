import { useState } from 'react';
import { Button } from '@/button/Button';
import { IconButton } from '@/button/IconButton';
import { Checkbox } from '@/form/checkbox/Checkbox';
import { Switch } from '@/form/switch/Switch';
import { CloseIcon } from '@/icons';
import { useStoryText } from '@/storybook/storyLocale';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';

/**
 * Story helper: controls marked `aria-disabled`. They can be focused and read, and pressing them
 * does nothing. The count shows it.
 */
export function MarkedDisabled() {
  const t = useStoryText();
  const [pressed, setPressed] = useState(0);
  const count = () => setPressed((before) => before + 1);

  return (
    <div className={st.buttons}>
      <Button aria-disabled onClick={count}>
        <T>Save</T>
      </Button>
      <IconButton aria-disabled aria-label={t('Delete')} icon={<CloseIcon />} onClick={count} />
      <Switch aria-disabled onChange={count}>
        <T>Email notifications</T>
      </Switch>
      <Checkbox aria-disabled="false" onChange={count}>
        <T>Send</T>
      </Checkbox>
      <output>
        <T>Times pressed:</T> {pressed}
      </output>
    </div>
  );
}
