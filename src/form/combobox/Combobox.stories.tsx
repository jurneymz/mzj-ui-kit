import type { Meta, StoryObj } from '@storybook/react-vite';
import { useStoryText } from '../../storybook/storyLocale';
import { T } from '../../storybook/T';
import * as st from '../../storybook/story.css';
import { FormField } from '../field/FormField';
import { Combobox } from './Combobox';

const prefectures = [
  'Hokkaido',
  'Aomori',
  'Iwate',
  'Miyagi',
  'Akita',
  'Yamagata',
  'Fukushima',
  'Tokyo',
  'Kanagawa',
  'Osaka',
  'Kyoto',
  'Fukuoka',
  'Okinawa',
] as const;

interface ExampleProps {
  startWith?: string;
}

function Example({ startWith = '' }: ExampleProps) {
  const t = useStoryText();
  const options = prefectures.map((name) => ({ value: name.toLowerCase(), label: t(name) }));
  return (
    <div className={st.stageList}>
      <div className={st.narrow}>
        <FormField label={<T>Prefecture</T>} description={<T>Type to narrow the list down.</T>}>
          <Combobox options={options} defaultValue={startWith} name="prefecture" />
        </FormField>
      </div>
    </div>
  );
}

/**
 * A select for a long list: type to narrow it down, then choose with the pointer or the keyboard.
 * For a short list, use `Select`.
 */
const meta = {
  title: 'Parts/Form/Combobox',
  component: Example,
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Empty: Story = {};
export const Chosen: Story = { args: { startWith: 'tokyo' } };
