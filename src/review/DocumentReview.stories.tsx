import type { Meta, StoryObj } from '@storybook/react-vite';
import { DocumentReview } from '@/samples/review/DocumentReview';

/**
 * A document reviewed by an assistant, worked through by a person. Put together from general
 * parts:
 *
 * - `SplitLayout` and `SidePanel`: the document at the left, the findings at the right.
 * - `FindingMark` in the document and `Finding` in the panel share a number; the mark jumps to
 *   the finding.
 * - `FindingSummary` and `FindingList`: how many there are, and what must be dealt with first.
 * - `ActionBar` with a `ProgressCount`: how far the person is, and the button that finishes. While
 *   something required is left, the button says so.
 * - `Badge` and `Button` for a part of the document that is still empty; `RadioGroup` for how
 *   much of each finding shows; `Banner` for the note above.
 */
const meta = {
  title: 'Examples/Chat and AI/Document review',
  component: DocumentReview,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof DocumentReview>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NothingHandled: Story = {};
export const RequiredHandled: Story = { args: { initialHandled: [1, 2] } };
