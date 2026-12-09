import { useRef, useState, type SubmitEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '@/button/Button';
import { CompletionMessage } from '@/completion/CompletionMessage';
import { ConfirmDialog } from '@/dialog/ConfirmDialog';
import { SummaryList } from '@/summary-list/SummaryList';
import { Checkbox } from './checkbox/Checkbox';
import { ErrorSummary } from './error-summary/ErrorSummary';
import { FormField } from './field/FormField';
import { Fieldset } from './fieldset/Fieldset';
import { RadioGroup } from './radio/RadioGroup';
import { Input } from './input/Input';
import { Radio } from './radio/Radio';
import { Select } from './select/Select';
import { Textarea } from './textarea/Textarea';
import { contactSummary, type ContactAnswers } from '@/samples/forms/contactSummary';
import type { StoryText } from '@/storybook/storyDictionary';
import { useStoryText } from '@/storybook/storyLocale';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';
import { Stack } from '@/stack/Stack';

type Errors = Partial<Record<'name' | 'email' | 'topic' | 'reply' | 'agree', StoryText>>;

/**
 * A whole form, in three steps:
 * 1. Checked on submit: every problem listed at the top and next to its field, focus moved to the first.
 * 2. A dialog shows what was entered and asks before sending.
 * 3. Once sent, the form is replaced by the result, so it cannot be sent twice.
 */
function ContactForm() {
  const form = useRef<HTMLFormElement>(null);
  const t = useStoryText();
  const [errors, setErrors] = useState<Errors>({});
  const [checking, setChecking] = useState<ContactAnswers | null>(null);
  const [sent, setSent] = useState(false);

  const submit = (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const answers: ContactAnswers = {
      name: String(data.get('name') ?? '').trim(),
      email: String(data.get('email') ?? ''),
      topic: String(data.get('topic') ?? ''),
      reply: String(data.get('reply') ?? ''),
    };
    const next: Errors = {};
    if (!answers.name) next.name = 'Enter your name.';
    if (!answers.email.includes('@')) next.email = 'Enter an email address that includes @.';
    if (!answers.topic) next.topic = 'Select a topic.';
    if (!answers.reply) next.reply = 'Choose how we should reply.';
    if (!data.get('agree')) next.agree = 'Agree to the terms to continue.';
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) {
      form.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setChecking(answers);
  };

  const handleBack = () => setChecking(null);
  const handleSend = () => {
    setChecking(null);
    setSent(true);
  };
  const handleAgain = () => setSent(false);

  const summary = Object.entries(errors).map(([name, message]) => ({ name, message: t(message) }));

  if (sent) {
    return (
      <CompletionMessage
        title={<T>Message sent</T>}
        actions={
          <Button variant="outline" onClick={handleAgain}>
            <T>Send another message</T>
          </Button>
        }
      >
        <T>We will reply within 3 business days.</T>
      </CompletionMessage>
    );
  }

  return (
    <form ref={form} noValidate onSubmit={submit} className={st.narrow}>
      <Stack gap={24}>
        <ErrorSummary errors={summary} />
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
        <ConfirmDialog
          open={checking !== null}
          title={<T>Send this message?</T>}
          description={<T>Check what you entered before sending.</T>}
          confirmLabel={<T>Send</T>}
          cancelLabel={<T>Back</T>}
          onConfirm={handleSend}
          onCancel={handleBack}
        >
          {checking && <SummaryList items={contactSummary(checking, t)} />}
        </ConfirmDialog>
      </Stack>
    </form>
  );
}

const meta = {
  title: 'Examples/Forms/Contact form',
  component: ContactForm,
} satisfies Meta<typeof ContactForm>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
