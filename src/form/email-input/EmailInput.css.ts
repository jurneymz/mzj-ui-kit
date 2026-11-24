import { style } from '@vanilla-extract/css';
import { list, option } from '../listbox.css';
import { vars } from '../../theme/tokens.css';

export const root = style({ position: 'relative', minWidth: 0 });

// The list and its rows are shared with `Combobox`.
export { list, option };

// The part the user typed stays regular weight; the part being offered stands out.
export const typed = style({
  color: vars.color.textSecondary,
  // On the active row the whole address takes the row's colour, so it stays readable on the highlight.
  selectors: { [`${option}[aria-selected="true"] &`]: { color: 'inherit' } },
});
