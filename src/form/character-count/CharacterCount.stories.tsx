import { useState, type ChangeEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '../../storybook/T';
import * as st from '../../storybook/story.css';
import { FormField } from '../field/FormField';
import { Textarea } from '../textarea/Textarea';
import { CharacterCount } from './CharacterCount';

interface ExampleProps {
  /** What is in the box at the start. */
  startWith?: string;
}

const MAX = 40;

/**
 * A count under a text box, given to `FormField` as `count`. Type past the limit: the count turns
 * into an error, the text is not cut off, and the field says what to do, on the same line.
 */
function Example({ startWith = '' }: ExampleProps) {
  const [text, setText] = useState(startWith);
  const handleChange = (event: ChangeEvent<HTMLTextAreaElement>) => setText(event.target.value);

  let error;
  if (text.length > MAX) error = <T>Write 40 characters or fewer.</T>;

  return (
    <div className={st.narrow}>
      <FormField
        label={<T>Message</T>}
        error={error}
        count={<CharacterCount count={text.length} max={MAX} />}
      >
        <Textarea value={text} onChange={handleChange} />
      </FormField>
    </div>
  );
}

const meta = {
  title: 'Parts/Form/CharacterCount',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const NearTheLimit: Story = { args: { startWith: 'Please send me the application guide.' } };
export const OverTheLimit: Story = {
  args: { startWith: 'Please send me the application guide by post, today.' },
};
