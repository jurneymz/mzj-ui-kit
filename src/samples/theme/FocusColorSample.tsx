import { Button } from '@/button/Button';
import { Input } from '@/form/input/Input';
import { FocusColorScope } from '@/theme/FocusColorScope';
import { focusColors, type FocusColor } from '@/theme/focusColors';
import { useStoryText } from '@/storybook/storyLocale';
import * as st from '@/storybook/story.css';
import { T } from '@/storybook/T';
import { Stack } from '@/stack/Stack';

export interface FocusColorSampleProps {
  /**
   * `key`: nothing set, the indicator follows the key colour. `dads`: black with yellow.
   * `own`: the three made from one colour, teal.
   */
  colors?: 'key' | 'dads' | 'own';
}

/** One colour: the line, the ring and the ground are made from it. */
const OWN = '#0f766e';

/** A button and a text box to move through with Tab, inside a `FocusColorScope`. */
export function FocusColorSample({ colors = 'key' }: FocusColorSampleProps) {
  const t = useStoryText();

  let color: string | FocusColor = {};
  if (colors === 'dads') color = focusColors.dads;
  if (colors === 'own') color = OWN;

  return (
    <FocusColorScope color={color} className={st.narrow}>
      <Stack gap={16}>
        <Input aria-label={t('Name')} />
        <div className={st.buttons}>
          <Button>
            <T>Save</T>
          </Button>
          <Button variant="outline">
            <T>Cancel</T>
          </Button>
        </div>
      </Stack>
    </FocusColorScope>
  );
}
