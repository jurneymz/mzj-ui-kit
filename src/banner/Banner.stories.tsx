import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';
import { Banner } from './Banner';
import { Stack } from '@/stack/Stack';

/**
 * A message for the whole page or section. It stays until closed, unlike a toast.
 * Set `announce` when it appears after something the person did.
 */
const meta = {
  title: 'Parts/Feedback/Banner',
  component: Banner,
  args: {
    title: 'Maintenance on 12 March',
    children: 'The service is unavailable from 1:00 to 5:00.',
  },
} satisfies Meta<typeof Banner>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Info: Story = {};

export const Tones: Story = {
  render: () => (
    <Stack gap={16} className={st.narrow}>
      <Banner tone="info" title={<T>Maintenance on 12 March</T>}>
        <T>The service is unavailable from 1:00 to 5:00.</T>
      </Banner>
      <Banner tone="success" title={<T>Your application was received</T>} />
      <Banner tone="warning" title={<T>Your session ends in 5 minutes</T>}>
        <T>Save your work to keep it.</T>
      </Banner>
      <Banner tone="error" title={<T>The file could not be saved</T>}>
        <T>Check your connection and try again.</T>
      </Banner>
    </Stack>
  ),
};

function ClosableExample() {
  const [open, setOpen] = useState(true);
  const handleClose = () => setOpen(false);
  if (!open) return null;
  return (
    <Banner tone="success" title={<T>Your application was received</T>} onClose={handleClose} />
  );
}

export const Closable: Story = { render: () => <ClosableExample /> };
