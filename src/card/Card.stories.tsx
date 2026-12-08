import type { Meta, StoryObj } from '@storybook/react-vite';
import { ApplicationIcon, DocumentsIcon, MoneyIcon } from '../icons';
import { SampleThumbnail } from '../storybook/data/SampleThumbnail';
import { useStoryText } from '../storybook/storyLocale';
import * as st from '../storybook/story.css';
import { Card } from './Card';
import type { CardOrientation } from './CardOrientationContext';
import { CardGrid } from './CardGrid';

interface ExampleProps {
  /** Show the picture of each card. */
  thumbnails?: boolean;
  /** The picture above the words, or beside them. */
  orientation?: CardOrientation;
  /** As many cards to a row as fit, or one card as wide as the grid. */
  columns?: 'auto' | 1;
}

/**
 * Four cards with very different amounts of text; those side by side are the same height. A
 * title shows up to two lines and a description up to three, then ends in an ellipsis (the
 * fourth card), and the whole text shows when the pointer rests on it. The text is smaller in a
 * narrower card. Tags keep to one line,
 * with a count of those that did not fit ("+2").
 * The whole card is one link.
 */
function Example({ thumbnails = true, orientation, columns }: ExampleProps) {
  const t = useStoryText();

  let guide;
  let subsidy;
  let fees;
  let documents;
  if (thumbnails) {
    guide = <SampleThumbnail icon={<DocumentsIcon size={40} />} />;
    subsidy = <SampleThumbnail icon={<ApplicationIcon size={40} />} />;
    fees = <SampleThumbnail icon={<MoneyIcon size={40} />} />;
    documents = <SampleThumbnail icon={<DocumentsIcon size={40} />} />;
  }

  return (
    <div className={st.page}>
      <CardGrid orientation={orientation} columns={columns}>
        <Card
          title={t('Application guide')}
          href="#guide"
          thumbnail={guide}
          description={t('How to apply online, step by step.')}
          tags={[t('Guide')]}
        />
        <Card
          title={t('Subsidy for small businesses: who can apply and what to prepare')}
          href="#subsidy"
          thumbnail={subsidy}
          description={t(
            "For businesses with 20 employees or fewer. Prepare an identity document, your bank account details and last year's tax return. Applications close on 14 March.",
          )}
          tags={[{ label: t('Open'), tone: 'info' }, t('Subsidy'), t('Small businesses')]}
        />
        <Card
          title={t('Fee table')}
          href="#fees"
          thumbnail={fees}
          description={t('The fee for a standard application is 300 yen.')}
          tags={[t('Fees')]}
        />
        <Card
          title={t(
            'Documents needed for the subsidy for small businesses and where to send them, with the deadlines for each kind of business',
          )}
          href="#documents"
          thumbnail={documents}
          description={t(
            'The documents differ by the kind of business. A sole proprietor sends an identity document, a tax return and a bank statement. A company sends its registration, its accounts for two years, a tax certificate and a list of its officers. Send them online or by post to the office of your prefecture before the deadline.',
          )}
          tags={[t('Subsidy'), t('Documents'), t('Small businesses'), t('Guide'), t('Fees')]}
        />
      </CardGrid>
    </div>
  );
}

const meta = {
  title: 'Parts/Data/Card',
  component: Example,
  args: { thumbnails: true, orientation: 'vertical', columns: 'auto' },
  argTypes: {
    thumbnails: { control: 'boolean' },
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    columns: { control: 'inline-radio', options: ['auto', 1] },
  },
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithThumbnails: Story = {};
export const WithoutThumbnails: Story = { args: { thumbnails: false } };
/** The picture beside the words. Narrow the window: a card too narrow for that stands up. */
export const Horizontal: Story = { args: { orientation: 'horizontal' } };
export const HorizontalWithoutThumbnails: Story = {
  args: { orientation: 'horizontal', thumbnails: false },
};
/** One card to a row, as wide as the grid: a list of results, with more room for the words. */
export const HorizontalFullWidth: Story = { args: { orientation: 'horizontal', columns: 1 } };
