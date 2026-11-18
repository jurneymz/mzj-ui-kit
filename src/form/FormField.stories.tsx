import type { Meta, StoryObj } from '@storybook/react-vite';
import { Field, FieldDescription, FieldError, FieldLabel, FormField, RequiredMark } from './Field';
import { EmailInput } from './EmailInput';
import { Input } from './Input';
import { Select } from './Select';
import { Textarea } from './Textarea';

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
/** Type a name and "@": the browser offers the domains. The list looks different in each browser. */
export const EmailWithDomains: Story = {
  args: {
    description: 'Type "@" to choose a domain.',
    children: <EmailInput domains={['example.co.jp', 'example.com', 'gmail.com', 'outlook.com']} />,
  },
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
