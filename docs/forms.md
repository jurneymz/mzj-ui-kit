# Forms, dates and files

## A form from start to finish

Check, confirm, then replace the form with the result (see Examples / Forms / Contact form):

```tsx
<form noValidate onSubmit={check}>
  <ErrorSummary errors={[{ name: 'email', message: 'Enter an email address that includes @.' }]} />
  ...fields...
  <ConfirmDialog
    open={checking}
    title="Send this message?"
    confirmLabel="Send"
    cancelLabel="Back"
    onConfirm={send}
    onCancel={back}
  >
    <SummaryList items={[{ label: 'Name', value: name }]} />
  </ConfirmDialog>
</form>

// once sent, in place of the form
<CompletionMessage title="Message sent">We will reply within 3 business days.</CompletionMessage>
```

- `busy` on the submit button: While the request is on its way. The button greys out, keeps the
  focus and does nothing when pressed again, so the form is not sent twice.
- `aria-disabled`: The same for `Button`, `IconButton`, `Switch`, `Checkbox`, `Radio`, `Input`
  and `Textarea`. The control can still be reached by keyboard and screen reader, and cannot be
  pressed or changed.
- Enter: In a text box it sends the form. On a highlighted row of a list, a day of a calendar or
  a menu item, it chooses that instead.
- Esc: Closes the innermost thing that is open (a list, a calendar, a menu, a tooltip), and only
  then the dialog around it. See Guides / Keys in a form and in a dialog.
- Japanese, Korean and Chinese input: While text is being composed, Enter and the arrows are left
  to the input method. `Composer` does not send, and a list under a text box does not move.
- `ConfirmDialog` with a text box: Enter in the box presses the main button.
- `focusAfterClose`: For a dialog that deletes the thing it was opened from. The row and its
  button are gone, so say where the focus goes next: `focusAfterClose={listRef}`.

## Forms

```tsx
import { FormField, Input, Select, Textarea, RadioGroup, Radio, Fieldset, Checkbox } from 'mzj-ui-kit';

<FormField label="Email address" required description="Example: name@example.com" error={errors.email}>
  <Input name="email" type="email" />
</FormField>

<RadioGroup legend="How should we reply?" name="reply" required error={errors.reply}>
  <Radio value="email">Email</Radio>
  <Radio value="phone">Phone</Radio>
</RadioGroup>
```

`FormField` connects the label, description and error to the control, so you never write `htmlFor`,
`aria-describedby` or `aria-invalid` by hand. For another layout, build from `Field`, `FieldLabel`,
`FieldDescription` and `FieldError`. To plug in your own control, call `useFieldControl`. Rules from DADS:

- `EmailInput`: Completes the domain after "@" from the `domains` you pass, in a list under the
  field. Down and Up move, Enter chooses, Esc closes.
- Placeholders: There are none. The `placeholder` prop is blocked by the types. Put examples in
  `description`.
- Required: Written as text. Not an asterisk, and not colour alone.
- Errors: Say what is wrong and how to fix it, right under the control.
- `required`: Sets `aria-required`, not the browser's own validation. Validate in your submit
  handler, add `noValidate` to the form, and move the focus to the first field with an error.
  See Examples / Forms / Contact form.

## Dates

```tsx
<Fieldset legend="Date of birth" error={error}>
  <DateInput birthday value={date} onChange={setDate} />   {/* three boxes to type into */}
</Fieldset>

<Fieldset legend="Period of stay" error={error}>
  <DateRangePicker value={period} onChange={setPeriod} min="2025-01-01" />
</Fieldset>
```

- The value: What is typed, `{ year, month, day }` as text.
- `toIsoDate(value)`: Gives "YYYY-MM-DD", or "" while the date is incomplete or not real
  (31 February). Validate with it.
- Digits: The boxes take nothing else. Full-width digits from a Japanese keyboard (２０２５)
  become the usual ones.
- Pasting: A whole date pasted into any box fills all three: 2025/4/15, 2025年4月15日, 20250415.
- `DatePicker`, `DateRangePicker`: Add a calendar button. Typing and the calendar fill the same
  value.
- Errors: They come from the `Fieldset` around the date. The components do not decide what is
  wrong: compare the two dates of a range yourself and pass the message.
- Calendar: Weeks start on Sunday. In Japanese the year list shows the era: 2025年(令和7年).

## Checking an email address

```tsx
import { emailPattern, isEmail } from 'mzj-ui-kit';

register('email', {
  pattern: { value: emailPattern, message: 'Enter an email address such as name@example.com.' },
});
if (!isEmail(answers.email)) errors.email = '...';
```

One pattern for every form, so nobody writes their own. It is loose on purpose: it catches a
missing @ or dot, allows `.`, `+`, `_` and `-` before the @, and puts no upper limit on the ending
(.cloud, .technology). Whether the address is real is shown by sending it a message, not by a
stricter pattern. `Input` and `EmailInput` do not check anything themselves: the form decides.

## Choosing from a list

`Select` for a list short enough to scan. `Combobox` for a long one: type to narrow it down.

```tsx
<FormField label="Prefecture">
  <Combobox options={[{ value: 'tokyo', label: 'Tokyo' }]} value={value} onChange={setValue} />
</FormField>
```

Only an option can be chosen. The value, not the label, is what `onChange` and the form receive.

## React Hook Form

Optional. Install `react-hook-form` and import from `mzj-ui-kit/react-hook-form`.
You call `useForm()` yourself; the adapter removes `register`, `errors.x?.message` and the focus code.

```tsx
import { useForm } from 'react-hook-form';
import {
  Form,
  RhfField,
  RhfRadioGroup,
  RhfCheckbox,
  RhfFieldset,
  RhfFileUpload,
} from 'mzj-ui-kit/react-hook-form';

const form = useForm<Values>({ resolver: zodResolver(schema), defaultValues });
const Field = RhfField<Values>; // typed `name`

<Form form={form} onSubmit={save}>
  <Field name="email" label="Email address" required>
    <EmailInput domains={['example.co.jp']} />
  </Field>
  <RhfRadioGroup<Values> name="reply" legend="How should we reply?" required>
    <Radio value="email">Email</Radio>
    <Radio value="phone">Phone</Radio>
  </RhfRadioGroup>
  <Button type="submit">Send</Button>
</Form>;
```

Add `<RhfErrorSummary<Values> names={['email', 'reply']} />` at the top of the form to list every
problem there too, in the order of the fields.

The parts whose value is not one text input have their own adapters: `RhfSwitch` (a boolean),
`RhfCombobox` (the option value; it brings its own label and error), and `RhfDateInput`,
`RhfDatePicker`, `RhfDateRangePicker` (put them in an `RhfFieldset` with the same `name`, which shows
the error). Check a date with `toIsoDate` in a rule or a resolver. See Examples / Forms / Booking form.

On a failed submit, focus moves to the first field with an error. Without the adapter the components
still work with plain `register`: `<FormField label="Name" error={errors.name?.message}><Input {...register('name')} /></FormField>`.
See Examples / Forms / Contact form (React Hook Form).

## File upload

```tsx
import { FileUpload, createS3Uploader } from 'mzj-ui-kit';

const upload = createS3Uploader({
  // Your server signs; the browser never sees AWS keys.
  presign: (file, signal) =>
    fetch('/api/uploads/presign', { method: 'POST', body: JSON.stringify(file), signal }).then(
      (r) => r.json(),
    ),
});

<FileUpload
  label="Attachments"
  upload={upload}
  accept=".pdf,image/*"
  maxSize={10 * 1024 * 1024}
  maxFiles={5}
/>;
```

Several files upload at once (three in parallel), each with its own progress, cancel and retry.
Inside a form use `RhfFileUpload`: the value is the list of uploaded results, and the form cannot be
sent while a file is still uploading. For another layout use `useFileUpload`, `FileDropzone` and `FileList`.
Any backend works: `upload` is just `(file, { signal, onProgress, name }) => Promise<result>`.

### Already using Uppy

Keep your Uppy instance and its upload plugin (S3 multipart, tus, ...). `mzj-ui-kit/uppy` only replaces
Uppy's UI with this one. Uppy stays in charge of the queue, limits, retries and the upload itself.

```tsx
import { FileUpload } from 'mzj-ui-kit';
import { useUppyUpload, uppyAccept } from 'mzj-ui-kit/uppy';

const [uppy] = useState(() => new Uppy({ restrictions }).use(AwsS3, {/* your settings */}));
const controller = useUppyUpload(uppy);

<FileUpload label="Attachments" controller={controller} accept={uppyAccept(uppy)} />;
// in a form: <RhfFileUpload name="files" label="Attachments" controller={controller} />
```

File names are NFC-normalised before they reach Uppy. The adapter imports nothing from Uppy and uses
only `getFiles`, `addFile`, `removeFile`, `retryUpload`, `upload` and the `state-update` event.
Tested with @uppy/core and @uppy/aws-s3 6.3; older majors have the same methods but were not run here.

### Without Uppy: `createS3Uploader`

What `createS3Uploader` does so uploads do not break:

- Bytes: Sends the file's raw bytes as the request body. No base64, no text conversion.
- `Content-Type`: Sends the same one it gave to `presign` (`application/octet-stream` when the
  browser knows none). A different value than the signed one is the usual cause of
  `SignatureDoesNotMatch`.
- File names: Gives `presign` the name in NFC. macOS sends Korean and Japanese names decomposed
  (NFD).
- Retries: Network errors and 5xx are tried again with a fresh signature. S3 error codes become
  readable messages.
- Limits: One request per file, so 5 GB at most and no resume. Multipart upload is not included.

Server side (Node, AWS SDK v3). Not run against a real bucket from this repo: check it in yours.

```ts
import { PutObjectCommand, S3Client } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import { contentDisposition, fileExtension } from 'mzj-ui-kit';

export async function presign({ name, contentType, size }: PresignRequest) {
  // Never use the file name as the key: generate one, keep the name in your database.
  const key = `uploads/${crypto.randomUUID()}${fileExtension(name)}`;
  const disposition = contentDisposition(name); // ASCII-safe, carries the original name for downloads
  const url = await getSignedUrl(
    new S3Client({}),
    new PutObjectCommand({
      Bucket: BUCKET,
      Key: key,
      ContentType: contentType,
      ContentDisposition: disposition,
    }),
    { expiresIn: 300 },
  );
  // Headers that were signed must be sent back unchanged.
  return { url, key, headers: { 'Content-Type': contentType, 'Content-Disposition': disposition } };
}
```

Also check `size` and `contentType` on the server before signing; the browser-side limits are for
convenience, not security. The bucket needs a CORS rule that allows `PUT` from your origin, allows the
`Content-Type` and `Content-Disposition` headers, and exposes `ETag`.
