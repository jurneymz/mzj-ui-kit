import type { Meta, StoryObj } from '@storybook/react-vite';
import { IconButton } from './IconButton';

const Cross = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="m3 3 10 10M13 3 3 13" /></svg>
);

const meta = { title: 'Parts/IconButton', component: IconButton, args: { 'aria-label': 'Close', children: <Cross /> } } satisfies Meta<typeof IconButton>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
