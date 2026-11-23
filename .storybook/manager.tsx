// The manager is built with the classic JSX transform, so React must be in scope.
import React, { useEffect, useRef, type InputEvent } from 'react';
import { addons, types, useGlobals } from 'storybook/manager-api';
import { KEY_COLOR_PREVIEW } from '../src/storybook/keyColorEvent';
import { isHexColor } from '../src/theme/createKeyColor';
import { keyColors } from '../src/theme/keyColors';

/**
 * A colour picker in the toolbar, next to the Key colour list. Pick the fill; the preview makes the
 * other five colours from it with `createKeyColor`.
 *
 * - While you drag, the preview only repaints (a message, no story is rendered again).
 * - When the picker closes, the colour becomes the `keyColor` global, so it is kept in the address
 *   and applied to the next story.
 */
function KeyColorPicker() {
  const input = useRef<HTMLInputElement>(null);
  const [globals, updateGlobals] = useGlobals();
  const chosen = String(globals.keyColor);
  const shown = isHexColor(chosen) ? chosen : keyColors.blue.fill;

  const handleInput = (event: InputEvent<HTMLInputElement>) => {
    addons.getChannel().emit(KEY_COLOR_PREVIEW, event.currentTarget.value);
  };

  // The browser's own "change" fires once, when the picker closes. React's onChange fires on every move.
  useEffect(() => {
    const element = input.current;
    if (!element) return;
    const keep = () => updateGlobals({ keyColor: element.value });
    element.addEventListener('change', keep);
    return () => element.removeEventListener('change', keep);
  }, [updateGlobals]);

  return (
    <input
      // A new preset from the list resets the picker to that state.
      key={shown}
      ref={input}
      type="color"
      aria-label="Custom key colour"
      title="Custom key colour: pick the fill, the rest is made from it"
      defaultValue={shown}
      onInput={handleInput}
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
