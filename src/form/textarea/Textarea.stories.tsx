import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '../../storybook/T';
import { FormField } from '../field/FormField';
import { Textarea } from './Textarea';
import * as st from '../../storybook/story.css';

const meta = {
  title: 'Parts/Form/Textarea',
  component: Textarea,
  args: { 'aria-label': 'Message', size: 'md', resizable: false },
  argTypes: {
    size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] },
    rows: { control: { type: 'number', min: 1 } },
  },
  decorators: [
    (Story) => (
      <div className={st.fieldsLoose}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Textarea>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

/** Pick the size by how much you expect people to write. */
export const Sizes: Story = {
  render: () => (
    <>
      <FormField label={<T>Small: 2 lines</T>} description={<T>A short note.</T>}>
        <Textarea size="sm" />
      </FormField>
      <FormField label={<T>Medium: 4 lines</T>} description={<T>A message.</T>}>
        <Textarea size="md" />
      </FormField>
      <FormField label={<T>Large: 8 lines</T>} description={<T>A longer explanation.</T>}>
        <Textarea size="lg" />
      </FormField>
    </>
  ),
};

/** The user can drag the corner to make it taller. */
export const Resizable: Story = { args: { resizable: true } };

/** An exact number of lines, when none of the sizes fits. */
export const CustomRows: Story = { args: { rows: 6 } };
