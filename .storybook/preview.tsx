import type { Decorator, Preview } from '@storybook/react-vite';
import { addons } from 'storybook/preview-api';
import { StoryLocaleFrame } from '../src/storybook/StoryLocaleFrame';
import { StoryKeyColor } from '../src/storybook/StoryKeyColor';
import { KEY_COLOR_PREVIEW } from '../src/storybook/keyColorEvent';
import { paintKeyColor } from '../src/storybook/paintKeyColor';
import { translateArgs, type StoryLocale } from '../src/storybook/storyLocale';
// The same font stylesheet the package ships, so Storybook and Chromatic never call Google Fonts.
import '../src/theme/fonts.css';

/**
 * In the toolbar: Language, Key colour (presets) and a colour picker for any other key colour.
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

/**
 * Key colour in the toolbar: a preset from the list, or any colour from the picker next to it
 * (.storybook/manager.tsx). A page that shows every colour itself opts out and stays blue.
 */
const withKeyColor: Decorator = (Story, context) => {
  const fixed = context.parameters.keyColor === 'fixed';
  const chosen = fixed ? 'blue' : String(context.globals.keyColor ?? 'blue');
  return (
    <StoryKeyColor chosen={chosen}>
      <Story />
    </StoryKeyColor>
  );
};

// While a colour is dragged in the picker, only the CSS variables change. No story is rendered again.
addons.getChannel().on(KEY_COLOR_PREVIEW, paintKeyColor);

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
    options: {
      // The order of the sidebar. Parts are grouped by what they are for, not by the alphabet.
      storySort: {
        order: [
          'Theme',
          'Guides',
          'Parts',
          [
            'Actions',
            'Form',
            'Dates',
            'Files',
            'Feedback',
            'Overlays',
            'Navigation',
            'Data',
            'Chat and AI',
          ],
          'Examples',
          ['Forms', 'Screens', 'Chat and AI'],
        ],
      },
    },
    layout: 'padded',
    controls: { expanded: true },
    // Accessibility violations fail the story instead of only being listed.
    a11y: { test: 'error' },
  },
};

export default preview;
