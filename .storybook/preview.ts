import type { Preview } from '@storybook/react-vite';
// The same font stylesheet the package ships, so Storybook and Chromatic never call Google Fonts.
import '../src/theme/fonts.css';

const preview: Preview = {
  tags: ['autodocs'],
  parameters: {
    layout: 'padded',
    controls: { expanded: true },
    // Accessibility violations fail the story instead of only being listed.
    a11y: { test: 'error' },
  },
};

export default preview;
