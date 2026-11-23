import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { catalog } from './catalog';
import * as s from './Icons.stories.css';

const groups = ['DADS system', 'DADS service', 'Material Symbols'] as const;
const notes: Record<(typeof groups)[number], string> = {
  'DADS system': 'Icons that operate the interface. From the DADS icon materials.',
  'DADS service':
    'Pictograms for administrative services and procedures. From the DADS icon materials.',
  'Material Symbols':
    'Weight 300, sharp. Fills the gaps DADS leaves, as its icon guideline recommends for the web.',
};

interface GalleryProps {
  /** DADS sizes: 16 is the minimum, then multiples of 8. */
  size: 16 | 24 | 32 | 40;
  /** Line is the default. Use fill only to mark an active state. */
  variant: 'line' | 'fill';
}

function Gallery({ size, variant }: GalleryProps) {
  const [query, setQuery] = useState('');
  const visible = catalog.filter(
    (icon) =>
      (icon.style === variant || icon.group === 'Material Symbols') &&
      icon.name.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className={s.page}>
      <label className={s.searchLabel}>
        Find an icon
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          className={s.search}
        />
      </label>
      <p role="status" className={s.count}>
        {visible.length} icons
      </p>
      {groups.map((group) => {
        const icons = visible.filter((icon) => icon.group === group);
        if (!icons.length) return null;
        return (
          <section key={group} aria-label={group}>
            <h2 className={s.groupTitle}>{group}</h2>
            <p className={s.groupNote}>{notes[group]}</p>
            <ul className={s.grid}>
              {icons.map(({ name, Icon }) => (
                <li key={name} className={s.tile}>
                  <Icon size={size} />
                  <code className={s.name}>{name}</code>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

const meta = {
  title: 'Theme/Icons',
  component: Gallery,
  args: { size: 24, variant: 'line' },
  argTypes: {
    size: { control: 'inline-radio', options: [16, 24, 32, 40] },
    variant: { control: 'inline-radio', options: ['line', 'fill'] },
  },
  parameters: {
    docs: {
      source: {
        code: 'import { AddIcon } from \'mzj-ui-kit/icons\';\n\n<AddIcon size={24} />\n<AddIcon label="Add item" /> // announced to screen readers',
      },
    },
  },
} satisfies Meta<typeof Gallery>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Line: Story = {};
export const Fill: Story = { args: { variant: 'fill' } };
