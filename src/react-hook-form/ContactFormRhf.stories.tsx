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

// The rules and the type of the values come from one place.
const schema = z.object({
  name: z.string().trim().min(1, 'Enter your name.'),
  email: z.email('Enter an email address that includes @.'),
  topic: z.string().min(1, 'Select a topic.'),
  message: z.string().max(500, 'Use 500 characters or fewer.'),
  reply: z.enum(['email', 'phone'], 'Choose how we should reply.'),
  files: z.array(z.object({ key: z.string() })).max(3, 'Add up to 3 files.'),
  agree: z.boolean().refine((value) => value, 'Agree to the terms to continue.'),
});
type Values = z.infer<typeof schema>;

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
  const form = useForm<Values>({
    resolver: zodResolver(schema),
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
      <Field name="name" label="Name" required>
        <Input autoComplete="name" />
      </Field>
      <Field name="email" label="Email address" required description='Type "@" to choose a domain.'>
        <EmailInput domains={['example.co.jp', 'example.com', 'gmail.com']} />
      </Field>
      <Field name="topic" label="Topic" required>
        <Select>
          <option value="">Select a topic</option>
          <option value="billing">Billing</option>
          <option value="account">Account</option>
          <option value="other">Something else</option>
        </Select>
      </Field>
      <Field name="message" label="Message" description="Optional. Up to 500 characters.">
        <Textarea />
      </Field>
      <RhfRadioGroup<Values> name="reply" legend="How should we reply?" required>
        <Radio value="email">Email</Radio>
        <Radio value="phone">Phone</Radio>
      </RhfRadioGroup>
      <RhfFileUpload<Values, { key: string }>
        name="files"
        label="Attachments"
        description="Optional. Up to 3 files, 10 MB each."
        upload={demoUpload}
        maxSize={10 * 1024 * 1024}
      />
      <RhfFieldset<Values> name="agree" legend="Terms" required>
        <RhfCheckbox<Values> name="agree">I agree to the terms of use</RhfCheckbox>
      </RhfFieldset>
      <div style={{ display: 'flex', gap: 12 }}>
        <Button type="submit">Send</Button>
        <Button
          variant="outline"
          onClick={() => {
            form.reset();
            setSent(null);
          }}
        >
          Reset
        </Button>
      </div>
      <p role="status" style={{ margin: 0, minHeight: 24 }}>
        {sent ? 'Sent. We will reply within 3 business days.' : ''}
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
