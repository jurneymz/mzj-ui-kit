import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';
import { FormField } from '@/form/field/FormField';
import { Input } from '@/form/input/Input';
import { ErrorSummary } from './ErrorSummary';
import { Stack } from '@/stack/Stack';

function Example() {
  const errors = [
    { name: 'name', message: <T>Enter your name.</T> },
    { name: 'email', message: <T>Enter an email address that includes @.</T> },
  ];
  return (
    <form noValidate className={st.narrow}>
      <Stack gap={24}>
        <ErrorSummary errors={errors} />
        <FormField label={<T>Name</T>} required error={<T>Enter your name.</T>}>
          <Input name="name" />
        </FormField>
        <FormField
          label={<T>Email address</T>}
          required
          error={<T>Enter an email address that includes @.</T>}
        >
          <Input name="email" type="email" />
        </FormField>
      </Stack>
    </form>
  );
}

/**
 * Every problem of a form at the top of it. Press a message to go to its field.
 * In a whole form, see Examples / Forms / Contact form.
 */
const meta = {
  title: 'Parts/Form/ErrorSummary',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
