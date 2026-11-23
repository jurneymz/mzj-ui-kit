import type { Meta, StoryObj } from '@storybook/react-vite';
import { KeyColorScope } from '../theme/KeyColorScope';
import { keyColors, type KeyColorName } from '../theme/keyColors';
import { KeyColorSample } from './KeyColorSample';
import * as s from './KeyColors.css';

const notes: Record<KeyColorName, string> = {
  blue: 'The DADS key colour. This is the default.',
  lightBlue: 'DADS Light Blue 800.',
  green: 'DADS Green 900 (800 is too light on its pale background).',
  purple: 'DADS Purple 800.',
  magenta: 'DADS Magenta 800.',
  orange: 'DADS Orange 900 (800 is too light on its pale background).',
  ink: 'Neutral near-black, as in the keio-rinri-assist mock.',
};

const names = Object.keys(keyColors) as KeyColorName[];

/**
 * Every preset of `keyColors`, each inside its own `KeyColorScope`.
 * Only the key colour changes: text, borders, errors and the focus ring stay as they are.
 * To try a colour on any other story, use the Key colour switch in the toolbar.
 */
function KeyColors() {
  return (
    <div className={s.page}>
      {names.map((name) => (
        <section key={name} aria-labelledby={`key-${name}`} className={s.section}>
          <div>
            <h2 id={`key-${name}`} className={s.heading}>
              <code className={s.code}>keyColors.{name}</code>
            </h2>
            <p className={s.note}>{notes[name]}</p>
          </div>
          <KeyColorScope color={keyColors[name]}>
            <KeyColorSample name={name} />
          </KeyColorScope>
        </section>
      ))}
    </div>
  );
}

const meta = {
  title: 'Theme/Key colours',
  component: KeyColors,
  // The page shows every colour itself, so the toolbar switch is ignored here.
  parameters: { keyColor: 'fixed' },
} satisfies Meta<typeof KeyColors>;
export default meta;
export const Presets: StoryObj<typeof meta> = {};
