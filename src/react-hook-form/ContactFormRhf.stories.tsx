import { useState } from 'react';
import { useFormStateEmitter } from '@canonical/storybook-addon-form-state';
import { zodResolver } from '@hookform/resolvers/zod';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { useForm, type UseFormReturn } from 'react-hook-form';
import { z } from 'zod';
import { Button } from '../button/Button';
import type { Uploader } from '../file-upload/types';
import { EmailInput } from '../form/email-input/EmailInput';
import { Input } from '../form/input/Input';
import { Radio } from '../form/radio/Radio';
import { Select } from '../form/select/Select';
import { Textarea } from '../form/textarea/Textarea';
import { Form } from './Form';
import { RhfCheckbox } from './RhfCheckbox';
import { RhfField } from './RhfField';
import { RhfFieldset } from './RhfFieldset';
import { RhfFileUpload } from './RhfFileUpload';
import { RhfRadioGroup } from './RhfRadioGroup';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';

// The rules and the type of the values come from one place.
// `t` translates the messages, so the same schema serves the English and the Japanese story.
const makeSchema = (t: (text: string) => string) =>
  z.object({
    name: z.string().trim().min(1, t('Enter your name.')),
    email: z.email(t('Enter an email address that includes @.')),
    topic: z.string().min(1, t('Select a topic.')),
    message: z.string().max(500, t('Use 500 characters or fewer.')),
    reply: z.enum(['email', 'phone'], t('Choose how we should reply.')),
    files: z.array(z.object({ key: z.string() })).max(3, t('Add up to 3 files.')),
    agree: z.boolean().refine((value) => value, t('Agree to the terms to continue.')),
  });
type Values = z.infer<ReturnType<typeof makeSchema>>;

// Binding the values type once makes `name` autocomplete and catches typos.
const Field = RhfField<Values>;

// Stand-in for `createS3Uploader({ presign })`, so the story needs no server.
const demoUpload: Uploader<{ key: string }> = (file, { name, signal, onProgress }) =>
  new Promise((resolve, reject) => {
    let sent = 0;
    const timer = setInterval(() => {
      sent += 0.2;
      onProgress(sent);
      if (sent >= 1) {
        clearInterval(timer);
        resolve({ key: `uploads/${file.size}-${name}` });
      }
    }, 200);
    signal.addEventListener('abort', () => {
      clearInterval(timer);
      reject(new DOMException('Upload cancelled', 'AbortError'));
    });
  });

/**
 * The same form as Examples / Contact form, with React Hook Form and zod.
 * No `register`, no `errors.x?.message`, no focus code: the adapter does those.
 * Open the "Form State" panel below the canvas to watch the values and errors change.
 */
function ContactFormRhf() {
  const [sent, setSent] = useState<Values | null>(null);
  const t = useStoryText();
  const form = useForm<Values>({
    resolver: zodResolver(makeSchema(t)),
    defaultValues: { name: '', email: '', topic: '', message: '', files: [], agree: false },
  });

  // Shows this form's values and errors in the "Form State" panel of Storybook while you type.
  useFormStateEmitter(form as unknown as UseFormReturn);

  return (
    <Form
      form={form}
      onSubmit={(values) => setSent(values)}
      onInvalid={() => setSent(null)}
      style={{ display: 'grid', gap: 24, maxWidth: 480 }}
    >
      <Field name="name" label={<T>Name</T>} required>
        <Input autoComplete="name" />
      </Field>
      <Field
        name="email"
        label={<T>Email address</T>}
        required
        description={<T>Type "@" to choose a domain.</T>}
      >
        <EmailInput domains={['example.co.jp', 'example.com', 'gmail.com']} />
      </Field>
      <Field name="topic" label={<T>Topic</T>} required>
        <Select>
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
      </Field>
      <Field
        name="message"
        label={<T>Message</T>}
        description={<T>Optional. Up to 500 characters.</T>}
      >
        <Textarea />
      </Field>
      <RhfRadioGroup<Values> name="reply" legend={<T>How should we reply?</T>} required>
        <Radio value="email">
          <T>Email</T>
        </Radio>
        <Radio value="phone">
          <T>Phone</T>
        </Radio>
      </RhfRadioGroup>
      <RhfFileUpload<Values, { key: string }>
        name="files"
        label={<T>Attachments</T>}
        description={<T>Optional. Up to 3 files, 10 MB each.</T>}
        upload={demoUpload}
        maxSize={10 * 1024 * 1024}
      />
      <RhfFieldset<Values> name="agree" legend={<T>Terms</T>} required>
        <RhfCheckbox<Values> name="agree">
          <T>I agree to the terms of use</T>
        </RhfCheckbox>
      </RhfFieldset>
      <div style={{ display: 'flex', gap: 12 }}>
        <Button type="submit">
          <T>Send</T>
        </Button>
        <Button
          variant="outline"
          onClick={() => {
            form.reset();
            setSent(null);
          }}
        >
          <T>Reset</T>
        </Button>
      </div>
      <p role="status" style={{ margin: 0, minHeight: 24 }}>
        {sent && <T>Sent. We will reply within 3 business days.</T>}
      </p>
      {sent && (
        <pre data-testid="values" style={{ margin: 0, fontSize: 14, whiteSpace: 'pre-wrap' }}>
          {JSON.stringify(sent, null, 2)}
        </pre>
      )}
    </Form>
  );
}

const meta = {
  title: 'Examples/Contact form (React Hook Form)',
  component: ContactFormRhf,
} satisfies Meta<typeof ContactFormRhf>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
