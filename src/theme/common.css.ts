import type { StyleRule } from '@vanilla-extract/css';
import { typography } from './typography';
import { vars } from './tokens.css';

/**
 * Style fragments that many components repeat. Spread them into a style instead of writing them out:
 *
 *   export const meta = style({ ...text.caption, ...row(vars.space[8]), color: vars.color.textSecondary });
 *
 * Like `focusRing`, these are for authoring .css.ts files in this repo and are not part of the published API.
 */

type TextStyle = keyof typeof typography.text;

/** Size, weight and line height of a text style, in one spread: `...text.label`. */
export const text = Object.fromEntries(
  (Object.keys(typography.text) as TextStyle[]).map((name) => [
    name,
    {
      fontSize: vars.text[name].size,
      fontWeight: vars.text[name].weight,
      lineHeight: vars.text[name].lineHeight,
    },
  ]),
) as Record<TextStyle, StyleRule>;

/** A `<ul>` or `<ol>` used for structure only: no bullets, no indent. */
export const listReset: StyleRule = { margin: 0, padding: 0, listStyle: 'none' };

/** Children side by side, centred on the cross axis, with a gap. */
export const row = (gap: string): StyleRule => ({ display: 'flex', alignItems: 'center', gap });

/** Children stacked, with a gap. */
export const stack = (gap: string): StyleRule => ({ display: 'grid', gap });
