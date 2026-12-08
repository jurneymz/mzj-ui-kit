import { Accordion } from '@/accordion/Accordion';
import { AccordionItem } from '@/accordion/AccordionItem';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';

export interface FaqAccordionProps {
  /** Opening one question closes the others. */
  oneAtATime?: boolean;
}

/** Three questions about the sample application, the first one open. */
export function FaqAccordion({ oneAtATime = false }: FaqAccordionProps) {
  let name;
  if (oneAtATime) name = 'faq';

  return (
    <div className={st.article}>
      <Accordion>
        <AccordionItem name={name} defaultOpen title={<T>Who can apply?</T>}>
          <p className={st.answerText}>
            <T>Businesses with 20 employees or fewer that are registered in the prefecture.</T>
          </p>
        </AccordionItem>
        <AccordionItem name={name} title={<T>What documents do I need?</T>}>
          <p className={st.answerText}>
            <T>An identity document, your bank account details and the tax return of last year.</T>
          </p>
        </AccordionItem>
        <AccordionItem name={name} title={<T>How long does it take?</T>}>
          <p className={st.answerText}>
            <T>About two weeks from the day all the documents have arrived.</T>
          </p>
        </AccordionItem>
      </Accordion>
    </div>
  );
}
