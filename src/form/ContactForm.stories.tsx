import { useRef, useState, type SubmitEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { Checkbox } from './checkbox/Checkbox';
import { FormField } from './field/FormField';
import { Fieldset } from './fieldset/Fieldset';
import { RadioGroup } from './radio/RadioGroup';
import { Input } from './input/Input';
import { Radio } from './radio/Radio';
import { Select } from './select/Select';
import { Textarea } from './textarea/Textarea';

type Errors = Partial<Record<'name' | 'email' | 'topic' | 'reply' | 'agree', string>>;

/** A whole form: checked on submit, errors next to each field, focus moved to the first problem. */
function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const next: Errors = {};
    if (!String(data.get('name') ?? '').trim()) next.name = 'Enter your name.';
    if (!String(data.get('email') ?? '').includes('@'))
      next.email = 'Enter an email address that includes @.';
    if (!data.get('topic')) next.topic = 'Select a topic.';
    if (!data.get('reply')) next.reply = 'Choose how we should reply.';
    if (!data.get('agree')) next.agree = 'Agree to the terms to continue.';
    setErrors(next);
    setSent(Object.keys(next).length === 0);
    const first = Object.keys(next)[0];
    if (first) form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  };

  return (
    <form
      ref={form}
      noValidate
      onSubmit={submit}
      style={{ display: 'grid', gap: 24, maxWidth: 480 }}
    >
      <FormField label="Name" required error={errors.name}>
        <Input name="name" autoComplete="name" />
      </FormField>
      <FormField
        label="Email address"
        required
        description="Example: name@example.com"
        error={errors.email}
      >
        <Input name="email" type="email" autoComplete="email" />
      </FormField>
      <FormField label="Topic" required error={errors.topic}>
        <Select name="topic" defaultValue="">
          <option value="">Select a topic</option>
          <option value="billing">Billing</option>
          <option value="account">Account</option>
          <option value="other">Something else</option>
        </Select>
      </FormField>
      <FormField label="Message" description="Optional. Up to 500 characters.">
        <Textarea name="message" maxLength={500} />
      </FormField>
      <RadioGroup legend="How should we reply?" name="reply" required error={errors.reply}>
        <Radio value="email">Email</Radio>
        <Radio value="phone">Phone</Radio>
      </RadioGroup>
      <Fieldset legend="Terms" required error={errors.agree}>
        <Checkbox name="agree">I agree to the terms of use</Checkbox>
      </Fieldset>
      <div>
        <Button type="submit">Send</Button>
      </div>
      <p role="status" style={{ margin: 0, minHeight: 24 }}>
        {sent ? 'Sent. We will reply within 3 business days.' : ''}
      </p>
    </form>
  );
}

const meta = {
  title: 'Examples/Contact form',
  component: ContactForm,
} satisfies Meta<typeof ContactForm>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
