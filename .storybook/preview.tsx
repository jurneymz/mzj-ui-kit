import type { Preview } from '@storybook/react-vite';
import { addons } from 'storybook/preview-api';
import { KEY_COLOR_PREVIEW } from '@/storybook/keyColorEvent';
import { paintKeyColor } from '@/storybook/paintKeyColor';
import { withKeyColor, withLocale } from './decorators';
import { globalTypes, initialGlobals } from './toolbar';
// The same font stylesheet the package ships, so Storybook and Chromatic never call Google Fonts.
import '@/theme/fonts.css';

/**
 * How every story is shown. toolbar.ts says what can be chosen in the toolbar, decorators.tsx
 * what a choice does to a story.
 */
// While a colour is dragged in the picker, only the CSS variables change. No story is rendered again.
addons.getChannel().on(KEY_COLOR_PREVIEW, paintKeyColor);

const preview: Preview = {
  tags: ['autodocs'],
  globalTypes,
  initialGlobals,
  decorators: [withKeyColor, withLocale],
  parameters: {
    // The order of the sidebar: by what a part is for, not by the alphabet. Written out here
    // because Storybook reads it from this file without running it.
    options: {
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
            'Layout',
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
