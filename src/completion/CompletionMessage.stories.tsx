import type { Meta, StoryObj } from '@storybook/react-vite';
import { Button } from '../button/Button';
import { T } from '../storybook/T';
import { CompletionMessage } from './CompletionMessage';

function Example() {
  return (
    <CompletionMessage
      title={<T>Message sent</T>}
      actions={
        <Button variant="outline">
          <T>Back to home</T>
        </Button>
      }
    >
      <T>We will reply within 3 business days.</T>
    </CompletionMessage>
  );
}

/**
 * Shown in place of a form once it has been sent. Focus moves to the title when it appears.
 * In a flow, see Examples / Forms / Contact form.
 */
const meta = {
  title: 'Parts/Feedback/CompletionMessage',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
