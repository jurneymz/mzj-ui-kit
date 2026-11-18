import type { Meta, StoryObj } from '@storybook/react-vite';
import { CopyField } from './CopyField';

const meta = {
  title: 'Parts/CopyField',
  component: CopyField,
  args: { label: 'Share your link', value: 'https://pay.example.com/l/6329103' },
  decorators: [
    (Story) => (
      <div style={{ maxWidth: 420 }}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CopyField>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
