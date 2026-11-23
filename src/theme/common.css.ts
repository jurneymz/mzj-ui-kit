import type { StyleRule } from '@vanilla-extract/css';
import { vars } from './tokens.css';

/**
 * Style fragments that many components repeat. Spread them into a style instead of writing them out:
 *
 *   export const meta = style({ ...text.caption, ...row(vars.space[8]), color: vars.color.textSecondary });
 *
 * Like `focusRing`, these are for authoring .css.ts files in this repo and are not part of the published API.
 */

/** The three properties of one text style from the theme. */
const textStyle = (name: keyof typeof vars.text): StyleRule => ({
  fontSize: vars.text[name].size,
  fontWeight: vars.text[name].weight,
  lineHeight: vars.text[name].lineHeight,
});

/** Size, weight and line height of a text style, in one spread: `...text.label`. */
export const text = {
  body: textStyle('body'),
  bodyLarge: textStyle('bodyLarge'),
  caption: textStyle('caption'),
  label: textStyle('label'),
  labelLarge: textStyle('labelLarge'),
  labelSmall: textStyle('labelSmall'),
  title: textStyle('title'),
  headingMedium: textStyle('headingMedium'),
  headingLarge: textStyle('headingLarge'),
};

/** A `<ul>` or `<ol>` used for structure only: no bullets, no indent. */
export const listReset: StyleRule = { margin: 0, padding: 0, listStyle: 'none' };

/** Children side by side, centred on the cross axis, with a gap. */
export const row = (gap: string): StyleRule => ({ display: 'flex', alignItems: 'center', gap });

/** Children stacked, with a gap. */
export const stack = (gap: string): StyleRule => ({ display: 'grid', gap });

/** One child, centred both ways: an icon in a square button, a mark in a box. */
export const centered: StyleRule = { display: 'grid', placeItems: 'center' };

/**
 * Selector pieces for "cannot be used right now". Both ways of disabling look the same:
 * the native `disabled` attribute and `aria-disabled` (which keeps the element focusable).
 * Append to a selector: `&${disabled}`, `&:hover${enabled}`, `${input}${disabled} + &`.
 */
export const disabled = ':is(:disabled, [aria-disabled="true"])';
export const enabled = ':not(:disabled, [aria-disabled="true"])';
