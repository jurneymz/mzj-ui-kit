import { useState } from 'react';
import { AccordionItem } from '@/accordion/AccordionItem';
import { Button } from '@/button/Button';
import { Tabs } from '@/tabs/Tabs';
import type { TabItem } from '@/tabs/TabButton';
import { useStoryText } from '@/storybook/storyLocale';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';

/**
 * Story helper: parts whose state the app keeps, in the two cases an app gets wrong most easily.
 * - The app says no: the accordion item is kept closed whatever is pressed.
 * - The chosen thing goes away: the tab that shows is removed.
 */
export function StateKeptByTheApp() {
  const t = useStoryText();
  const [asked, setAsked] = useState(0);
  const [withHistory, setWithHistory] = useState(true);

  const handleAsk = () => setAsked((before) => before + 1);
  const handleRemove = () => setWithHistory(false);

  const tabs: TabItem[] = [
    { id: 'details', label: t('Details'), content: <T>Subsidy for small businesses.</T> },
    { id: 'files', label: t('Files'), content: <T>No files yet.</T> },
  ];
  if (withHistory) {
    tabs.splice(1, 0, {
      id: 'history',
      label: t('History'),
      content: <T>Application received</T>,
    });
  }

  return (
    <div className={st.article}>
      <AccordionItem title={<T>How do I apply?</T>} open={false} onOpenChange={handleAsk}>
        <T>Subsidy for small businesses.</T>
      </AccordionItem>
      <output>
        <T>Times pressed:</T> {asked}
      </output>

      <Tabs label={t('Application details')} defaultValue="history" items={tabs} />
      <Button variant="outline" onClick={handleRemove}>
        <T>Delete</T>
      </Button>
    </div>
  );
}
