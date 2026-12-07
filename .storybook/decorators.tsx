import type { Decorator } from '@storybook/react-vite';
import { StoryLocaleFrame } from '../src/storybook/StoryLocaleFrame';
import { StoryKeyColor } from '../src/storybook/StoryKeyColor';
import { translateArgs, type StoryLocale } from '../src/storybook/storyLocale';

/**
 * In the toolbar: Language, Key colour (presets) and a colour picker for any other key colour.
 * The language switch changes two things at once:
 * the text the components write themselves (through LocaleProvider), and the sample text of the stories
 * (through src/storybook/storyDictionary.ts).
 */
export const withLocale: Decorator = (Story, context) => {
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
export const withKeyColor: Decorator = (Story, context) => {
  const fixed = context.parameters.keyColor === 'fixed';
  const chosen = fixed ? 'blue' : String(context.globals.keyColor ?? 'blue');
  return (
    <StoryKeyColor chosen={chosen}>
      <Story />
    </StoryKeyColor>
  );
};
