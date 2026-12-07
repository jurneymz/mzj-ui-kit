import { addons, types } from 'storybook/manager-api';
import { KeyColorPicker } from './KeyColorPicker';

// Storybook's own frame (the toolbar and the sidebar). The stories are set up in preview.tsx.
addons.register('mzj/key-color', () => {
  addons.add('mzj/key-color/picker', {
    type: types.TOOL,
    title: 'Custom key colour',
    render: KeyColorPicker,
  });
});
