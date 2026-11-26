import type { Meta, StoryObj } from '@storybook/react-vite';
import { CopyField } from './CopyField';
import * as st from '../storybook/story.css';

const meta = {
  title: 'Parts/Data/CopyField',
  component: CopyField,
  args: { label: 'Share your link', value: 'https://pay.example.com/l/6329103' },
  decorators: [
    (Story) => (
      <div className={st.narrow}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof CopyField>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
