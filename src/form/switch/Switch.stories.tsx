import type { Meta, StoryObj } from '@storybook/react-vite';
import { Switch } from './Switch';

/**
 * The DADS on/off switch. Use it for a setting that takes effect at once.
 * For a choice that is sent with a form, use a checkbox.
 */
const meta = {
  title: 'Parts/Form/Switch',
  component: Switch,
  args: { children: 'Email notifications' },
} satisfies Meta<typeof Switch>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Off: Story = {};
export const On: Story = { args: { defaultChecked: true } };
export const Disabled: Story = { args: { disabled: true } };
