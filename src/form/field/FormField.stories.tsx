import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field } from './Field';
import { FieldDescription } from './FieldDescription';
import { FieldError } from './FieldError';
import { FieldLabel } from './FieldLabel';
import { FormField } from './FormField';
import { RequiredMark } from './RequiredMark';
import { EmailInput } from '../email-input/EmailInput';
import { Input } from '../input/Input';
import { Select } from '../select/Select';
import { Textarea } from '../textarea/Textarea';

const meta = {
  title: 'Parts/Form/FormField',
  component: FormField,
  args: { label: 'Email address', children: <Input type="email" autoComplete="email" /> },
  argTypes: { children: { control: false } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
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
      <div style={{ minHeight: 360 }}>
        <Story />
        <p style={{ marginTop: 24 }}>
          Content under the field is covered by the list, not pushed down.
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
        <option value="">Select a topic</option>
        <option value="billing">Billing</option>
        <option value="account">Account</option>
        <option value="other">Something else</option>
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
        Postal code <RequiredMark />
      </FieldLabel>
      <Input inputMode="numeric" autoComplete="postal-code" style={{ maxWidth: 160 }} />
      <FieldDescription>7 digits, no hyphen. Example: 1000001</FieldDescription>
      <FieldError>Enter 7 digits.</FieldError>
    </Field>
  ),
};
