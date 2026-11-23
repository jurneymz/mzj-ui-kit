import type { Meta, StoryObj } from '@storybook/react-vite';
import { Input } from './Input';
import { Select } from '../select/Select';
import { Textarea } from '../textarea/Textarea';
import { T } from '../../storybook/T';

const meta = {
  title: 'Parts/Form/Input',
  component: Input,
  args: { 'aria-label': 'Name' },
  argTypes: { size: { control: 'inline-radio', options: ['lg', 'md', 'sm'] } },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420, display: 'grid', gap: 16 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Input>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Sizes: Story = {
  render: () => (
    <>
      <Input aria-label="Large" size="lg" defaultValue="Large, 56px" />
      <Input aria-label="Medium" size="md" defaultValue="Medium, 48px" />
      <Input aria-label="Small" size="sm" defaultValue="Small, 40px" />
    </>
  ),
};
export const States: Story = {
  render: () => (
    <>
      <Input aria-label="Invalid" invalid defaultValue="Invalid" />
      <Input aria-label="Read-only" readOnly defaultValue="Read-only: can be copied, not edited" />
      <Input aria-label="Disabled" disabled defaultValue="Disabled" />
    </>
  ),
};
export const SelectAndTextarea: Story = {
  render: () => (
    <>
      <Select aria-label="Currency" defaultValue="JPY">
        <option value="JPY">
          <T>JPY Japanese yen</T>
        </option>
        <option value="USD">
          <T>USD US dollar</T>
        </option>
      </Select>
      <Select aria-label="Currency, disabled" disabled defaultValue="JPY">
        <option value="JPY">
          <T>JPY Japanese yen</T>
        </option>
      </Select>
      <Textarea
        aria-label="Notes"
        defaultValue="The user can drag the corner to make this taller."
      />
    </>
  ),
};
