import type { Meta, StoryObj } from '@storybook/react-vite';
import { useStoryText } from '../storybook/storyLocale';
import { Breadcrumbs } from './Breadcrumbs';

interface ExampleProps {
  /** A long last page, to see the line wrap. */
  long?: boolean;
}

/**
 * Where this page is: the pages above it as links, then the page itself as text. The line wraps;
 * nothing is cut off.
 */
function Example({ long = false }: ExampleProps) {
  const t = useStoryText();

  let last = 'A-1024';
  if (long)
    last = t('Documents needed for the subsidy for small businesses and where to send them');

  return (
    <Breadcrumbs
      items={[
        { label: t('Home'), href: '#home' },
        { label: t('Applications'), href: '#applications' },
        { label: last },
      ]}
    />
  );
}

const meta = {
  title: 'Parts/Navigation/Breadcrumbs',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LongPageName: Story = { args: { long: true } };
