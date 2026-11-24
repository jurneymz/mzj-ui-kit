import type { Meta, StoryObj } from '@storybook/react-vite';
import { InformationFillIcon } from '../icons';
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
        <p className={t.note}>
          The smallest area a finger can press without hitting its neighbour: 44 by 44 pixels. DADS
          asks for it on everything that can be pressed. WCAG 2.2 requires 24 by 24 (2.5.8, level
          AA) and recommends 44 by 44 (2.5.5, level AAA).
        </p>
        <ul className={t.list}>
          <li className={t.row}>
            <code className={t.token}>vars.size.target</code>
            <span>
              <span className={s.target}>
                <InformationFillIcon />
              </span>
              <span className={t.noteBlock}>
                44px. The picture may be smaller than this (the 24px icon here), the area that takes
                the press may not. Used by icon buttons, large checkboxes and radios, and the rows
                of a list you choose from. Small buttons and inputs grow to it on a touch screen.
              </span>
            </span>
          </li>
        </ul>
      </section>

      <section className={t.section} aria-labelledby="size-control">
        <h2 id="size-control" className={t.heading}>
          Control heights
        </h2>
        <p className={t.note}>
          Inputs, selects and buttons that sit on one line share a height, so they line up. Buttons
          use md and lg; a small button is 36px, the DADS size for dense places.
        </p>
        <ul className={t.list}>
          {controls.map(([name, value, use]) => (
            <li key={name} className={t.row}>
              <code className={t.token}>vars.size.control.{name}</code>
              <span>
                <span className={s.control[name]} />
                <span className={t.noteBlock}>
                  {value}. {use}
                </span>
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className={t.section} aria-labelledby="size-icon">
        <h2 id="size-icon" className={t.heading}>
          Icon sizes
        </h2>
        <p className={t.note}>
          The four sizes DADS draws its icons for. Pass the number to the icon:{' '}
          <code className={t.token}>{'<InformationFillIcon size={16} />'}</code>. In a style, use
          the token.
        </p>
        <ul className={t.list}>
          {icons.map(([name, size, use]) => (
            <li key={name} className={t.row}>
              <code className={t.token}>vars.size.icon.{name}</code>
              <span>
                <InformationFillIcon size={size} />
                <span className={t.noteBlock}>
                  {size}px. {use}
                </span>
              </span>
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
