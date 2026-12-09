import type { Meta, StoryObj } from '@storybook/react-vite';
import { Banner } from '@/banner/Banner';
import { Button } from '@/button/Button';
import { FormField } from '@/form/field/FormField';
import { Input } from '@/form/input/Input';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';
import { Stack } from './Stack';

const meta = {
  title: 'Parts/Layout/Stack',
  component: Stack,
  argTypes: { gap: { control: 'inline-radio', options: [8, 16, 24, 32] } },
  decorators: [
    (Story) => (
      <div className={st.narrow}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Stack>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: { gap: 16 },
  render: (args) => (
    <Stack {...args}>
      <Banner title={<T>Fill in both fields</T>} />
      <FormField label={<T>Name</T>}>
        <Input />
      </FormField>
      <FormField label={<T>Team</T>}>
        <Input />
      </FormField>
      <div>
        <Button>
          <T>Save</T>
        </Button>
      </div>
    </Stack>
  ),
};
