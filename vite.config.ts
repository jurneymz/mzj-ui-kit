import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import hoverOnlyWhereItExists from 'postcss-hover-media-feature';
import { defineConfig } from 'vite';

/**
 * Shared by Storybook and the library build (vite.lib.config.ts imports `css` from here).
 *
 * Every `:hover` rule is wrapped in `@media (hover: hover)` automatically. On a phone a tap leaves the
 * element "hovered" until the next tap elsewhere, so hover styles would stick; with this they only apply
 * where a pointer can really hover. Authors just write `:hover` as usual.
 */
export const css = { postcss: { plugins: [hoverOnlyWhereItExists()] } };

export default defineConfig({ plugins: [react(), vanillaExtractPlugin()], css });
