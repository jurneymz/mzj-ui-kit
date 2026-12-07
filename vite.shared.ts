import hoverOnlyWhereItExists from 'postcss-hover-media-feature';

/**
 * What Storybook (vite.config.ts) and the library build (vite.lib.config.ts) have in common.
 *
 * Every `:hover` rule is wrapped in `@media (hover: hover)` automatically. On a phone a tap leaves the
 * element "hovered" until the next tap elsewhere, so hover styles would stick; with this they only apply
 * where a pointer can really hover. Authors just write `:hover` as usual.
 */
export const css = { postcss: { plugins: [hoverOnlyWhereItExists()] } };
