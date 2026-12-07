import type { Preview } from '@storybook/react-vite';

/**
 * What the toolbar offers: the language, and the key colour (presets; the picker for any other
 * colour is in manager.tsx). decorators.tsx applies what is chosen.
 */
export const globalTypes: Preview['globalTypes'] = {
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
};

export const initialGlobals = { locale: 'en', keyColor: 'blue' };
