// The manager is built with the classic JSX transform, so React must be in scope.
import React, { type ChangeEvent } from 'react';
import { addons, types, useGlobals } from 'storybook/manager-api';
import { isHexColor } from '../src/theme/createKeyColor';
import { keyColors } from '../src/theme/keyColors';

/**
 * A colour picker in the toolbar, next to the Key colour list.
 * Pick any colour: it becomes the `keyColor` global, and the preview builds the other five colours
 * from it with `createKeyColor` (see preview.tsx).
 */
function KeyColorPicker() {
  const [globals, updateGlobals] = useGlobals();
  const chosen = String(globals.keyColor);
  const shown = isHexColor(chosen) ? chosen : keyColors.blue.fill;

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    updateGlobals({ keyColor: event.target.value });
  };

  return (
    <input
      type="color"
      aria-label="Custom key colour"
      title="Custom key colour: pick the fill, the rest is made from it"
      value={shown}
      onChange={handleChange}
    />
  );
}

addons.register('mzj/key-color', () => {
  addons.add('mzj/key-color/picker', {
    type: types.TOOL,
    title: 'Custom key colour',
    render: KeyColorPicker,
  });
});
