import { useState, type ComponentPropsWithoutRef, type SubmitEvent } from 'react';
import {
  FormProvider,
  type Path,
  type FieldValues,
  type SubmitErrorHandler,
  type SubmitHandler,
  type UseFormReturn,
} from 'react-hook-form';
import { type Guard, GuardContext } from './guards';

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
