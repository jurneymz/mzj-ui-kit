import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from './Field';
import { FieldDescription } from './FieldDescription';
import { FieldError } from './FieldError';
import { FieldLabel } from './FieldLabel';
import { FormField } from './FormField';
import { RequiredMark } from './RequiredMark';
import { EmailInput } from '@/form/email-input/EmailInput';
import { Input } from '@/form/input/Input';
import { Select } from '@/form/select/Select';
import { Textarea } from '@/form/textarea/Textarea';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';

const meta = {
  title: 'Parts/Form/FormField',
  component: FormField,
  args: { label: 'Email address', children: <Input type="email" autoComplete="email" /> },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div className={st.narrow}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof FormField>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const WithDescription: Story = {
  args: { description: 'We only use it to reply to you. Example: name@example.com' },
};
export const Required: Story = { args: { required: true } };
export const WithError: Story = {
  args: {
    required: true,
    description: 'Example: name@example.com',
    error: 'Enter an email address that includes @.',
    children: <Input type="email" autoComplete="email" defaultValue="hana.example.com" />,
  },
};
/**
 * Type a name and "@": the domains appear in a list over the content below.
 * Down/Up to move, Enter to choose, Esc to close. Five rows show at a time; the rest scroll.
 */
export const EmailWithDomains: Story = {
  args: {
    description: 'Type "@" to choose a domain.',
    children: (
      <EmailInput
        domains={[
          'example.co.jp',
          'example.com',
          'example.org',
          'gmail.com',
          'outlook.com',
          'icloud.com',
          'yahoo.co.jp',
          'naver.com',
        ]}
      />
    ),
  },
  decorators: [
    (Story) => (
      <div className={st.stageList}>
        <Story />
        <p className={st.below}>
          <T>Content under the field is covered by the list, not pushed down.</T>
        </p>
      </div>
    ),
  ],
};
export const WithSelect: Story = {
  args: {
    label: 'Topic',
    children: (
      <Select defaultValue="">
        <option value="">
          <T>Select a topic</T>
        </option>
        <option value="billing">
          <T>Billing</T>
        </option>
        <option value="account">
          <T>Account</T>
        </option>
        <option value="other">
          <T>Something else</T>
        </option>
      </Select>
    ),
  },
};
export const WithTextarea: Story = {
  args: {
    label: 'Message',
    description: 'Up to 500 characters.',
    children: <Textarea maxLength={500} />,
  },
};

/** Built from the parts, for a layout `FormField` does not cover: here the description sits under the control. */
export const FromParts: Story = {
  render: () => (
    <Field required>
      <FieldLabel size="lg">
        <T>Postal code</T> <RequiredMark />
      </FieldLabel>
      {/* The width goes on a wrapper: the input fills whatever it is put in. */}
      <div className={st.short}>
        <Input inputMode="numeric" autoComplete="postal-code" />
      </div>
      <FieldDescription>
        <T>7 digits, no hyphen. Example: 1000001</T>
      </FieldDescription>
      <FieldError>
        <T>Enter 7 digits.</T>
      </FieldError>
    </Field>
  ),
};
