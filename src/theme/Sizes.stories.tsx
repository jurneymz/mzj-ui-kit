import type { Meta, StoryObj } from '@storybook/react-vite';
import { InformationFillIcon } from '../icons';
import { Term } from '../term/Term';
import * as s from './Sizes.stories.css';
import * as t from './Typography.stories.css';

const controls = [
  [
    'sm',
    '40px',
    'Dense places: table rows, toolbars. On a touch screen it grows to the 44px target.',
  ],
  ['md', '48px', 'The default for inputs and buttons.'],
  ['lg', '56px', 'The main action of a screen, or a form made for phones.'],
] as const;

const icons = [
  ['sm', 16, 'Inside a line of small text: an error message, a caption.'],
  ['md', 24, 'The default: beside body text, inside a button.'],
  ['lg', 32, 'On its own, as the mark of a card or a list row.'],
  ['xl', 40, 'On its own, as the mark of a whole screen: the result of a form.'],
] as const;

const levels = [
  'WCAG has three levels.',
  'A: the minimum',
  'AA: what laws and contracts usually ask for',
  'AAA: the highest',
].join('\n');

/**
 * Sizes that repeat across components are tokens, so they are decided once.
 * A width or height that is used in one place stays a number in that place.
 */
function Sizes() {
  return (
    <div className={t.page}>
      <section className={t.section} aria-labelledby="size-target">
        <h2 id="size-target" className={t.heading}>
          Press target
        </h2>
        <div className={s.lead}>
          <p className={s.point}>
            The smallest area a finger can press without hitting its neighbour: 44 by 44 pixels.
          </p>
          <p className={s.point}>DADS asks for it on everything that can be pressed.</p>
          <p className={s.point}>
            WCAG 2.2 requires 24 by 24 (2.5.8, <Term description={levels}>level AA</Term>) and
            recommends 44 by 44 (2.5.5, <Term description={levels}>level AAA</Term>).
          </p>
        </div>
        <ul className={t.list}>
          <li className={s.row}>
            <code className={t.token}>vars.size.target</code>
            <span className={s.sample}>
              <span className={s.target}>
                <InformationFillIcon />
              </span>
            </span>
            <p className={s.use}>
              44px. The picture may be smaller than this (the 24px icon here), the area that takes
              the press may not. Used by icon buttons, large checkboxes and radios, and the rows of
              a list you choose from. Small buttons and inputs grow to it on a touch screen.
            </p>
          </li>
        </ul>
      </section>

      <section className={t.section} aria-labelledby="size-control">
        <h2 id="size-control" className={t.heading}>
          Control heights
        </h2>
        <div className={s.lead}>
          <p className={s.point}>
            Inputs, selects and buttons that sit on one line share a height, so they line up.
          </p>
          <p className={s.point}>
            Buttons use md and lg. A small button is 36px, the DADS size for dense places.
          </p>
        </div>
        <ul className={t.list}>
          {controls.map(([name, value, use]) => (
            <li key={name} className={s.row}>
              <code className={t.token}>vars.size.control.{name}</code>
              <span className={s.sample}>
                <span className={s.control[name]} />
              </span>
              <p className={s.use}>
                {value}. {use}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section className={t.section} aria-labelledby="size-icon">
        <h2 id="size-icon" className={t.heading}>
          Icon sizes
        </h2>
        <div className={s.lead}>
          <p className={s.point}>The four sizes DADS draws its icons for.</p>
          <p className={s.point}>
            On an icon, pass the number:{' '}
            <code className={t.token}>{'<InformationFillIcon size={16} />'}</code>
          </p>
          <p className={s.point}>In a style, use the token.</p>
        </div>
        <ul className={t.list}>
          {icons.map(([name, size, use]) => (
            <li key={name} className={s.row}>
              <code className={t.token}>vars.size.icon.{name}</code>
              <span className={s.sample}>
                <InformationFillIcon size={size} />
              </span>
              <p className={s.use}>
                {size}px. {use}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

const meta = { title: 'Theme/Sizes', component: Sizes } satisfies Meta<typeof Sizes>;
export default meta;
export const Scale: StoryObj<typeof meta> = {};
