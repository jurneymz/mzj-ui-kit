import type { Meta, StoryObj } from '@storybook/react-vite';
import { vars } from './tokens.css';
import * as s from './Theme.stories.css';

const groups: Record<string, [string, string][]> = {
  Text: [
    ['text', vars.color.text],
    ['textStrong', vars.color.textStrong],
    ['textSecondary', vars.color.textSecondary],
    ['textPlaceholder', vars.color.textPlaceholder],
  ],
  Surface: [
    ['surface', vars.color.surface],
    ['surfaceSubtle', vars.color.surfaceSubtle],
    ['border', vars.color.border],
    ['borderSubtle', vars.color.borderSubtle],
    ['track', vars.color.track],
  ],
  'Key (replaceable)': [
    ['key', vars.color.key],
    ['keyHover', vars.color.keyHover],
    ['keyActive', vars.color.keyActive],
    ['keySubtle', vars.color.keySubtle],
  ],
  Status: [
    ['success', vars.color.success],
    ['successSubtle', vars.color.successSubtle],
    ['error', vars.color.error],
    ['errorSubtle', vars.color.errorSubtle],
    ['progress', vars.color.progress],
    ['progressSubtle', vars.color.progressSubtle],
  ],
  Focus: [
    ['focusOutline', vars.color.focusOutline],
    ['focusRing', vars.color.focusRing],
  ],
};

function Colors() {
  return (
    <div className={s.page}>
      {Object.entries(groups).map(([group, swatches]) => (
        <section key={group}>
          <h2 className={s.groupTitle}>{group}</h2>
          <div className={s.grid}>
            {swatches.map(([name, value]) => (
              <div key={name} className={s.swatch}>
                {/* The colour itself is the one value that has to be set per swatch. */}
                <div className={s.chip} style={{ background: value }} />
                <div className={s.name}>{name}</div>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const meta = { title: 'Theme/Colors', component: Colors } satisfies Meta<typeof Colors>;
export default meta;
export const Palette: StoryObj<typeof meta> = {};
