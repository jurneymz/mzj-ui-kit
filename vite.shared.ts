import { fileURLToPath } from 'node:url';
import hoverOnlyWhereItExists from 'postcss-hover-media-feature';

/**
 * What Storybook (vite.config.ts) and the library build (vite.lib.config.ts) have in common.
 */

/**
 * `@/` is the `src` folder: `import { cx } from '@/theme/cx'`, from anywhere. The same alias is
 * in tsconfig.json (`paths`) for the type checker.
 */
export const resolve = { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } };

/**
 * Every `:hover` rule is wrapped in `@media (hover: hover)` automatically. On a phone a tap leaves the
 * element "hovered" until the next tap elsewhere, so hover styles would stick; with this they only apply
 * where a pointer can really hover. Authors just write `:hover` as usual.
 */
export const css = { postcss: { plugins: [hoverOnlyWhereItExists()] } };
