import type { Preview } from '@storybook/react-vite';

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
