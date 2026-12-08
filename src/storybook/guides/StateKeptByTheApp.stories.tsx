import type { Meta, StoryObj } from '@storybook/react-vite';
import { StateKeptByTheApp } from '@/samples/guides/StateKeptByTheApp';

/**
 * When the app keeps the state of a part (`open`, `value`), the part shows what the app says.
 *
 * - An accordion item with `open={false}` stays closed when it is pressed. It asks
 *   (`onOpenChange`); the app decides.
 * - Tabs whose chosen tab is taken away show the first tab, and the tabs can still be reached
 *   with the keyboard.
 */
const meta = {
  title: 'Guides/State kept by the app',
  component: StateKeptByTheApp,
} satisfies Meta<typeof StateKeptByTheApp>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
