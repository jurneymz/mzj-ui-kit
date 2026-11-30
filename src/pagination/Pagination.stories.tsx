import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Pagination } from './Pagination';

interface ExampleProps {
  /** The page that shows first. */
  startAt?: number;
}

/**
 * "Previous", where you are, "Next". At the first page "Previous" cannot be pressed, at the last
 * page "Next" cannot. The page is kept by the story, as an app would keep it.
 */
function Example({ startAt = 1 }: ExampleProps) {
  const [page, setPage] = useState(startAt);
  return <Pagination page={page} pageCount={10} onPageChange={setPage} />;
}

const meta = {
  title: 'Parts/Navigation/Pagination',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPage: Story = {};
export const Middle: Story = { args: { startAt: 3 } };
export const LastPage: Story = { args: { startAt: 10 } };
