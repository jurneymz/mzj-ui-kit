import { useState, type FormEvent } from 'react';
import { Button } from '@/button/Button';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';

/**
 * Story helper: a form whose button stays busy after the first press, as it would while the
 * request is on its way. The count shows that a busy button does not send the form again.
 */
export function BusySubmit() {
  const [sent, setSent] = useState(0);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent((before) => before + 1);
  };

  let label = <T>Save</T>;
  if (sent > 0) label = <T>Saving...</T>;

  return (
    <form className={st.buttons} onSubmit={handleSubmit}>
      <Button type="submit" busy={sent > 0}>
        {label}
      </Button>
      <output>
        <T>Times sent:</T> {sent}
      </output>
    </form>
  );
}
