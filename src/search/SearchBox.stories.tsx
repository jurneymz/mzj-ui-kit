import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import * as st from '../storybook/story.css';
import { useStoryText } from '../storybook/storyLocale';
import { SearchBox, type SearchBoxProps } from './SearchBox';

/** Keeps what is typed, as a screen would. */
function Example(props: Partial<SearchBoxProps>) {
  const t = useStoryText();
  const [value, setValue] = useState('');
  const handleSearch = () => undefined;

  return (
    <SearchBox
      label={t('Search applications')}
      onSearch={handleSearch}
      {...props}
      value={value}
      onValueChange={setValue}
    />
  );
}

/**
 * The DADS search box. Enter and the button ask for a search (`onSearch`). Without `onSearch`
 * there is no button, and the list is expected to follow the typing.
 */
const meta = {
  title: 'Parts/Form/Search box',
  component: Example,
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  decorators: [
    (Story) => (
      <div className={st.medium}>
        <Story />
      </div>
    ),
  ],
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const WithButton: Story = {};
export const AsYouType: Story = { args: { onSearch: undefined } };
