import type { Meta, StoryObj } from '@storybook/react-vite';
import { vars } from './tokens.css';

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
    <div style={{ display: 'grid', gap: 24, fontFamily: vars.font.sans, color: vars.color.text }}>
      {Object.entries(groups).map(([group, swatches]) => (
        <section key={group}>
          <h2 style={{ fontSize: 16, margin: '0 0 8px' }}>{group}</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fill, minmax(160px, 1fr))',
              gap: 12,
            }}
          >
            {swatches.map(([name, value]) => (
              <div
                key={name}
                style={{
                  border: `1px solid ${vars.color.borderSubtle}`,
                  borderRadius: 8,
                  overflow: 'hidden',
                }}
              >
                <div style={{ height: 48, background: value }} />
                <div style={{ fontFamily: vars.font.mono, fontSize: 14, padding: '6px 8px' }}>
                  {name}
                </div>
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
