import type { Meta, StoryObj } from '@storybook/react-vite';
import { ApplicationList } from '../storybook/data/ApplicationList';

/**
 * A list to search, filter and select from: `FilterBar` (a `SearchBox` and a `FilterField`),
 * `SelectionBar`, and a `DataTable` with `selection`.
 * Type "kita", choose a state, tick a few rows: the bar above the table says how many are
 * selected and what can be done with them.
 */
const meta = {
  title: 'Examples/Screens/List to search and select',
  component: ApplicationList,
} satisfies Meta<typeof ApplicationList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NothingSelected: Story = {};
export const TwoSelected: Story = { args: { initialSelected: ['A-1041', 'A-1039'] } };
