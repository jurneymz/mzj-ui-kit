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
import { T } from '../storybook/T';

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
      <FormField label={<T>Name</T>} required error={errors.name && <T>{errors.name}</T>}>
        <Input name="name" autoComplete="name" />
      </FormField>
      <FormField
        label={<T>Email address</T>}
        required
        description={<T>Example: name@example.com</T>}
        error={errors.email && <T>{errors.email}</T>}
      >
        <Input name="email" type="email" autoComplete="email" />
      </FormField>
      <FormField label={<T>Topic</T>} required error={errors.topic && <T>{errors.topic}</T>}>
        <Select name="topic" defaultValue="">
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
      </FormField>
      <FormField label={<T>Message</T>} description={<T>Optional. Up to 500 characters.</T>}>
        <Textarea name="message" maxLength={500} />
      </FormField>
      <RadioGroup
        legend={<T>How should we reply?</T>}
        name="reply"
        required
        error={errors.reply && <T>{errors.reply}</T>}
      >
        <Radio value="email">
          <T>Email</T>
        </Radio>
        <Radio value="phone">
          <T>Phone</T>
        </Radio>
      </RadioGroup>
      <Fieldset legend={<T>Terms</T>} required error={errors.agree && <T>{errors.agree}</T>}>
        <Checkbox name="agree">
          <T>I agree to the terms of use</T>
        </Checkbox>
      </Fieldset>
      <div>
        <Button type="submit">
          <T>Send</T>
        </Button>
      </div>
      <p role="status" style={{ margin: 0, minHeight: 24 }}>
        {sent && <T>Sent. We will reply within 3 business days.</T>}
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
