import { useState, type FormEvent } from 'react';
import { Button } from '@/button/Button';
import { Combobox } from '@/form/combobox/Combobox';
import { DatePicker } from '@/form/date-picker/DatePicker';
import { EmailInput } from '@/form/email-input/EmailInput';
import { FormField } from '@/form/field/FormField';
import { Fieldset } from '@/form/fieldset/Fieldset';
import { Switch } from '@/form/switch/Switch';
import { EditIcon, PrinterIcon } from '@/icons';
import { ActionMenu } from '@/menu/ActionMenu';
import { Term } from '@/term/Term';
import { useStoryText } from '@/storybook/storyLocale';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';
import { Stack } from '@/stack/Stack';

const DOMAINS = ['example.co.jp', 'example.com', 'example.org'];
const PREFECTURES = ['Tokyo', 'Osaka', 'Kyoto'] as const;

/**
 * Story helper: a form with one of every control that has keys of its own (a list, a calendar,
 * a menu, a tooltip). The count shows when the form itself was sent, so the stories can show
 * which key goes to the control and which to the form.
 */
export function EveryControlForm() {
  const t = useStoryText();
  const [sent, setSent] = useState(0);
  const [chosen, setChosen] = useState('');
  const options = PREFECTURES.map((name) => ({ value: name.toLowerCase(), label: t(name) }));

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSent((before) => before + 1);
  };

  return (
    <form className={st.narrow} onSubmit={handleSubmit}>
      <Stack gap={16}>
        <FormField label={<T>Prefecture</T>}>
          <Combobox options={options} name="prefecture" />
        </FormField>
        <FormField label={<T>Email address</T>}>
          <EmailInput domains={DOMAINS} name="email" />
        </FormField>
        <Fieldset legend={<T>Preferred date</T>}>
          <DatePicker name="date" />
        </Fieldset>
        <Switch name="notify">
          <T>Email notifications</T>
        </Switch>
        <p>
          <T>Time to a reply: three</T>{' '}
          <Term description={t('Monday to Friday, without public holidays.')}>
            <T>business days</T>
          </Term>
        </p>
        <div className={st.buttons}>
          <ActionMenu
            label={t('Actions for the application')}
            items={[
              { id: 'rename', label: t('Rename'), icon: <EditIcon /> },
              { id: 'print', label: t('Print'), icon: <PrinterIcon /> },
            ]}
            onSelect={setChosen}
          />
          <Button type="submit">
            <T>Send</T>
          </Button>
        </div>
        <output>
          <T>Times sent:</T> {sent}
        </output>
        <p role="status">{chosen && t('Chosen: ') + chosen}</p>
      </Stack>
    </form>
  );
}
