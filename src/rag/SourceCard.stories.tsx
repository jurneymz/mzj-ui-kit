import type { Meta, StoryObj } from '@storybook/react-vite';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { Highlight } from './Highlight';
import { SourceCard } from './SourceCard';
import { SourceList } from './SourceList';

interface ExampleProps {
  variant?: 'list' | 'frame';
}

function Example({ variant }: ExampleProps) {
  return (
    <div className={st.page}>
      <SourceList variant={variant}>
        <SourceCard
          index={1}
          title={<T>Application guide</T>}
          href="#guide"
          meta={<T>Page 12</T>}
          score={0.92}
        >
          <T>Applications are accepted online.</T>{' '}
          <Highlight>
            <T>Prepare an identity document and your bank account details.</T>
          </Highlight>
        </SourceCard>
        <SourceCard
          index={2}
          title={<T>Fee table</T>}
          meta={<T>Updated 1 April 2025</T>}
          score={0.71}
        >
          <T>The fee for a standard application is 300 yen.</T>
        </SourceCard>
        <SourceCard index={3} title={<T>Frequently asked questions</T>} score={0.38} />
      </SourceList>
    </div>
  );
}

/**
 * The documents a search (RAG) found: name, score, and the passage that was used, with the matching
 * words in a `Highlight`. The number is the one `CitationMark`s in the text point to.
 */
const meta = {
  title: 'Parts/Chat and AI/SourceCard',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

/** Rows, as under an answer. */
export const List: Story = {};
/** Framed cards, as on a page of search results. Narrow the window: they go to one per row. */
export const Cards: Story = { args: { variant: 'frame' } };
