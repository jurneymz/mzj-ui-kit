import type { Decorator, Preview } from '@storybook/react-vite';
import { StoryLocaleFrame } from '../src/storybook/StoryLocaleFrame';
import { translateArgs, type StoryLocale } from '../src/storybook/storyLocale';
// The same font stylesheet the package ships, so Storybook and Chromatic never call Google Fonts.
import '../src/theme/fonts.css';

/**
 * Language switch in the toolbar. It changes two things at once:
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
  },
  initialGlobals: { locale: 'en' },
  decorators: [withLocale],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    // Accessibility violations fail the story instead of only being listed.
    a11y: { test: 'error' },
  },
};

export default preview;
