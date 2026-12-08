import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { css, resolve } from './vite.shared';

/** For Storybook (dev and build). The package itself is built with vite.lib.config.ts. */
export default defineConfig({ plugins: [react(), vanillaExtractPlugin()], css, resolve });
