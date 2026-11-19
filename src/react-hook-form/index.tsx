import {
  cloneElement,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
  type ComponentPropsWithoutRef,
  type ReactElement,
  type ReactNode,
  type SubmitEvent,
} from 'react';
import {
  FormProvider,
  get,
  useController,
  useFormContext,
  useFormState,
  type FieldPath,
  type Path,
  type FieldValues,
  type RegisterOptions,
  type SubmitErrorHandler,
  type SubmitHandler,
  type UseFormRegisterReturn,
  type UseFormReturn,
} from 'react-hook-form';
import { FileUpload, type FileUploadProps } from '../file-upload/FileUpload';
import type { UploadItem } from '../file-upload/types';
import { Checkbox, type CheckboxProps } from '../form/Checkbox';
import { FormField, type FormFieldProps } from '../form/Field';
import { Fieldset, RadioGroup, type FieldsetProps, type RadioGroupProps } from '../form/Fieldset';

/**
 * React Hook Form adapter. Import from 'mzj-ui-kit/react-hook-form'.
 * You still call `useForm()` yourself, so `watch`, `setValue`, `reset` and resolvers work as usual.
 * These parts only remove the wiring you would repeat for every field: `register`, the error message,
 * and the accessibility attributes that go with it.
 *
 * For a typed `name`, bind the values type once:  const Field = RhfField<Values>;
 */

/** Message of the error at `name`, if any. Reads only that field's state, so other fields do not re-render. */
export function useFieldError<T extends FieldValues>(name: FieldPath<T>): string | undefined {
  const { control } = useFormContext<T>();
  const { errors } = useFormState({ control, name });
  return messageOf(get(errors, name));
}

/** The text to show for a React Hook Form error. A rule without a message still needs something on screen. */
function messageOf(error: { message?: unknown } | undefined): string | undefined {
  if (!error) return undefined;
  if (typeof error.message === 'string' && error.message !== '') return error.message;
  return 'Invalid value';
}

export interface FormProps<T extends FieldValues> extends Omit<
  ComponentPropsWithoutRef<'form'>,
  'onSubmit' | 'onInvalid'
> {
  /** What `useForm()` returned. */
  form: UseFormReturn<T>;
  /** Called with the values once every rule passes. */
  onSubmit: SubmitHandler<T>;
  /** Called when a rule fails. Focus has already moved to the first field with an error. */
  onInvalid?: SubmitErrorHandler<T>;
}

/**
 * Checks that must pass before the form is validated at all, whatever resolver is in use.
 * `RhfFileUpload` uses it so a form cannot be sent while a file is still uploading.
 */
type Guard = () => string | undefined;
const GuardContext = createContext<Map<string, Guard> | null>(null);

/** `<form>` connected to React Hook Form. Turns the browser's own validation bubbles off. */
export function Form<T extends FieldValues>({
  form,
  onSubmit,
  onInvalid,
  children,
  ...rest
}: FormProps<T>) {
  // One map for the life of the form. State (not a ref) because it is handed to children while rendering.
  const [guards] = useState(() => new Map<string, Guard>());

  const handleSubmit = (event: SubmitEvent<HTMLFormElement>) => {
    // Ask every guard first (e.g. "a file is still uploading").
    const blocked: { name: Path<T>; message: string }[] = [];
    for (const [name, guard] of guards) {
      const message = guard();
      if (message) blocked.push({ name: name as Path<T>, message });
    }

    if (blocked.length === 0) {
      void form.handleSubmit(onSubmit, onInvalid)(event);
      return;
    }

    // Something is not ready: show why on that field and move focus there instead of submitting.
    event.preventDefault();
    for (const { name, message } of blocked) form.setError(name, { type: 'guard', message });
    form.setFocus(blocked[0].name);
  };

  return (
    <GuardContext.Provider value={guards}>
      <FormProvider {...form}>
        <form noValidate {...rest} onSubmit={handleSubmit}>
          {children}
        </form>
      </FormProvider>
    </GuardContext.Provider>
  );
}

export interface RhfFieldProps<T extends FieldValues> extends Omit<
  FormFieldProps,
  'error' | 'children'
> {
  /** Field name, as in `register(name)`. */
  name: FieldPath<T>;
  /** Validation rules, as in `register(name, rules)`. Not needed when the form uses a resolver (zod etc.). */
  rules?: RegisterOptions<T, FieldPath<T>>;
  /**
   * One control (`Input`, `Textarea`, `Select`, `EmailInput`): it is registered for you.
   * Or a function, when you need the register props yourself.
   */
  children: ReactElement | ((field: UseFormRegisterReturn) => ReactNode);
}

/** `FormField` that registers its control and shows that field's error. */
export function RhfField<T extends FieldValues = FieldValues>({
  name,
  rules,
  children,
  ...rest
}: RhfFieldProps<T>) {
  const { register } = useFormContext<T>();
  const error = useFieldError<T>(name);
  const field = register(name, rules);

  // A function child gets the register props to place itself; an element child gets them added.
  let control: ReactNode;
  if (typeof children === 'function') control = children(field);
  else control = cloneElement(children, field);

  return (
    <FormField error={error} {...rest}>
      {control}
    </FormField>
  );
}

export interface RhfCheckboxProps<T extends FieldValues> extends Omit<CheckboxProps, 'name'> {
  name: FieldPath<T>;
  rules?: RegisterOptions<T, FieldPath<T>>;
}

/**
 * `Checkbox` registered by name. One box gives a boolean; several with the same `name` and different
 * `value`s give an array. Put them in an `RhfFieldset` to show the error.
 */
export function RhfCheckbox<T extends FieldValues = FieldValues>({
  name,
  rules,
  ...rest
}: RhfCheckboxProps<T>) {
  const { register } = useFormContext<T>();
  return <Checkbox {...rest} {...register(name, rules)} />;
}

export interface RhfFieldsetProps<T extends FieldValues> extends Omit<FieldsetProps, 'error'> {
  /** Field whose error the group shows. */
  name: FieldPath<T>;
}

/** `Fieldset` that shows the error of `name`. For checkboxes. */
export function RhfFieldset<T extends FieldValues = FieldValues>({
  name,
  ...rest
}: RhfFieldsetProps<T>) {
  return <Fieldset error={useFieldError<T>(name)} {...rest} />;
}

export interface RhfRadioGroupProps<T extends FieldValues> extends Omit<
  RadioGroupProps,
  'name' | 'value' | 'defaultValue' | 'onChange' | 'error'
> {
  name: FieldPath<T>;
  rules?: RegisterOptions<T, FieldPath<T>>;
}

/** `RadioGroup` whose value lives in the form. Put plain `Radio` elements inside. */
export function RhfRadioGroup<T extends FieldValues = FieldValues>({
  name,
  rules,
  id,
  ...rest
}: RhfRadioGroupProps<T>) {
  const auto = useId();
  const groupId = id ?? auto;
  const { control } = useFormContext<T>();
  const { field, fieldState } = useController({ control, name, rules });
  // On a failed submit React Hook Form focuses the field: send that to the selected (or first) radio.
  const { ref } = field;
  useEffect(() => {
    ref({
      focus: () => {
        const group = document.getElementById(groupId);
        if (!group) return;
        // The selected radio if there is one, otherwise the first that can be used.
        const target =
          group.querySelector<HTMLInputElement>('input:checked:not(:disabled)') ??
          group.querySelector<HTMLInputElement>('input:not(:disabled)');
        if (target) target.focus();
      },
    });
  });
  return (
    <RadioGroup
      {...rest}
      id={groupId}
      name={field.name}
      value={String(field.value ?? '')}
      onChange={field.onChange}
      onBlur={field.onBlur}
      error={messageOf(fieldState.error)}
    />
  );
}

export interface RhfFileUploadProps<T extends FieldValues, R> extends Omit<
  FileUploadProps<R>,
  'error' | 'onChange' | 'buttonRef'
> {
  name: FieldPath<T>;
  /** Rules for the value (the array of results). Not needed when the form uses a resolver. */
  rules?: RegisterOptions<T, FieldPath<T>>;
  /** Shown if the form is submitted while a file is still uploading. */
  uploadingMessage?: string;
  /** Shown if the form is submitted while a file is in the failed state. */
  failedMessage?: string;
  onChange?: (items: UploadItem<R>[]) => void;
}

/**
 * `FileUpload` whose form value is the array of results of the files that finished uploading
 * (with `createS3Uploader`: key, url, name, size, contentType of each).
 * Inside `Form`, the form cannot be submitted while a file is still uploading or has failed.
 * Note: `form.reset()` does not empty the list. Give the component a new `key` to start over.
 */
export function RhfFileUpload<T extends FieldValues = FieldValues, R = unknown>({
  name,
  rules,
  uploadingMessage = 'Wait until every file has finished uploading.',
  failedMessage = 'Remove the files that failed, or try them again.',
  onChange,
  ...rest
}: RhfFileUploadProps<T, R>) {
  const { control, clearErrors } = useFormContext<T>();
  const guards = useContext(GuardContext);
  const state = useRef<UploadItem<R>[]>([]);
  const { field, fieldState } = useController({ control, name, rules });

  const blocked = useCallback(() => {
    if (state.current.some((item) => item.status === 'queued' || item.status === 'uploading'))
      return uploadingMessage;
    if (state.current.some((item) => item.status === 'error')) return failedMessage;
    return undefined;
  }, [uploadingMessage, failedMessage]);

  useEffect(() => {
    if (!guards) return; // used outside `Form`: nothing to register with
    guards.set(name, blocked);
    return () => void guards.delete(name);
  }, [guards, name, blocked]);

  const handleChange = (items: UploadItem<R>[]) => {
    state.current = items;
    // Drop the "still uploading" message once it is no longer true.
    const guardShown = fieldState.error !== undefined && fieldState.error.type === 'guard';
    if (guardShown && !blocked()) clearErrors(name);

    // The form value is the results of the finished files. Only report it when it really changed.
    const done = items.filter((item) => item.status === 'done').map((item) => item.result as R);
    const previous = field.value ?? [];
    if (JSON.stringify(done) !== JSON.stringify(previous)) field.onChange(done);
    onChange?.(items);
  };

  return (
    <FileUpload<R>
      {...rest}
      buttonRef={field.ref}
      error={messageOf(fieldState.error)}
      onChange={handleChange}
    />
  );
}
