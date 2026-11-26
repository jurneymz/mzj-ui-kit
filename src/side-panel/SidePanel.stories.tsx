import { useState, type MouseEvent } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { AppShell } from '../app-shell/AppShell';
import { Button } from '../button/Button';
import { CitationMark } from '../rag/CitationMark';
import { Highlight } from '../rag/Highlight';
import { SourceCard } from '../rag/SourceCard';
import { SourceList } from '../rag/SourceList';
import { TextDiff } from '../rag/TextDiff';
import { useStoryText } from '../storybook/storyLocale';
import { T } from '../storybook/T';
import * as st from '../storybook/story.css';
import { SidePanel } from './SidePanel';
import { SplitLayout } from './SplitLayout';

interface ExampleProps {
  /** Start with the panel showing. */
  startOpen?: boolean;
}

/**
 * Content at the left, a panel at the right. Press a number in the text: the panel opens and the
 * source that was meant is tinted. The panel stays in view while the content scrolls, and moves under
 * the content on a narrow screen.
 */
function Example({ startOpen = false }: ExampleProps) {
  const t = useStoryText();
  const [open, setOpen] = useState(startOpen);
  const [selected, setSelected] = useState(0);

  const handleShow = () => setOpen(true);
  const handleClose = () => {
    setOpen(false);
    setSelected(0);
  };
  const handleCite = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    setSelected(Number(event.currentTarget.dataset.source));
    setOpen(true);
  };

  const sources = (
    <SidePanel title={<T>Sources</T>} onClose={handleClose}>
      <SourceList>
        <SourceCard
          index={1}
          title={<T>Application guide</T>}
          href="#guide"
          meta={<T>Page 12</T>}
          score={0.92}
          selected={selected === 1}
        >
          <Highlight>
            <T>Write the deadline as a date.</T>
          </Highlight>{' '}
          <T>Applications are accepted online.</T>
        </SourceCard>
        <SourceCard index={2} title={<T>Fee table</T>} score={0.71} selected={selected === 2}>
          <T>The fee for a standard application is 300 yen.</T>
        </SourceCard>
      </SourceList>
    </SidePanel>
  );

  return (
    <AppShell title={<T>Application Desk</T>}>
      <SplitLayout open={open} panel={sources}>
        <div className={st.page}>
          <h1 className={st.pageTitle}>
            <T>Application check</T>
          </h1>
          <p className={st.answerText}>
            <T>The assistant compared your draft with similar documents.</T>
          </p>
          <div>
            <Button variant="outline" size="sm" onClick={handleShow}>
              <T>Show sources</T>
            </Button>
          </div>
          <h2 className={st.sampleTitle}>
            <T>Purpose of the application</T>
          </h2>
          <p className={st.answerText}>
            <T>This application is for the subsidy for small businesses.</T>
            <CitationMark index={2} href="#source-2" data-source="2" onClick={handleCite} />
          </p>
          <h2 className={st.sampleTitle}>
            <T>Deadline</T>
          </h2>
          <TextDiff
            before={t('Please submit the form until Friday.')}
            after={t('Please submit the form by Friday, 14 March.')}
          />
          <p className={st.answerText}>
            <T>The guide asks for the deadline as a date.</T>
            <CitationMark index={1} href="#source-1" data-source="1" onClick={handleCite} />
          </p>
        </div>
      </SplitLayout>
    </AppShell>
  );
}

const meta = {
  title: 'Examples/Chat and AI/Content with side panel',
  component: Example,
  parameters: { layout: 'fullscreen' },
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {};
export const Open: Story = { args: { startOpen: true } };
