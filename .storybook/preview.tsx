import type { Decorator, Preview } from '@storybook/react-vite';
import { StoryLocaleFrame } from '../src/storybook/StoryLocaleFrame';
import { KeyColorScope } from '../src/theme/KeyColorScope';
import { keyColors, type KeyColorName } from '../src/theme/keyColors';
import { translateArgs, type StoryLocale } from '../src/storybook/storyLocale';
// The same font stylesheet the package ships, so Storybook and Chromatic never call Google Fonts.
import '../src/theme/fonts.css';

/**
 * Two switches in the toolbar: Language and Key colour.
 * The language switch changes two things at once:
 * the text the components write themselves (through LocaleProvider), and the sample text of the stories
 * (through src/storybook/storyDictionary.ts).
 */
const withLocale: Decorator = (Story, context) => {
  const locale = (context.globals.locale ?? 'en') as StoryLocale;
  return (
    <StoryLocaleFrame locale={locale}>
      <Story args={translateArgs(context.args, locale)} />
    </StoryLocaleFrame>
  );
};

/** Key colour switch in the toolbar: wraps the story in a `KeyColorScope` with the chosen preset. */
const withKeyColor: Decorator = (Story, context) => {
  const name = (context.globals.keyColor ?? 'blue') as KeyColorName;
  // "blue" is what the stylesheet already has. A page that shows every colour itself opts out.
  if (name === 'blue' || context.parameters.keyColor === 'fixed') return <Story />;
  return (
    <KeyColorScope color={keyColors[name]}>
      <Story />
    </KeyColorScope>
  );
};

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes: {
    locale: {
      description: 'Language of the components and the sample text',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'ja', title: '日本語' },
        ],
        dynamicTitle: true,
      },
    },
    keyColor: {
      description: 'Key colour of the components',
      toolbar: {
        title: 'Key colour',
        icon: 'paintbrush',
        items: [
          { value: 'blue', title: 'Blue (DADS default)' },
          { value: 'lightBlue', title: 'Light blue' },
          { value: 'green', title: 'Green' },
          { value: 'purple', title: 'Purple' },
          { value: 'magenta', title: 'Magenta' },
          { value: 'orange', title: 'Orange' },
          { value: 'ink', title: 'Ink' },
        ],
        dynamicTitle: true,
      },
    },
  },
  initialGlobals: { locale: 'en', keyColor: 'blue' },
  decorators: [withKeyColor, withLocale],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    // Accessibility violations fail the story instead of only being listed.
    a11y: { test: 'error' },
  },
};

export default preview;
