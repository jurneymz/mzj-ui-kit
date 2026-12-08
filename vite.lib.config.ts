import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';
import { css, resolve } from './vite.shared';

/**
 * Library build. Compiles vanilla-extract ahead of time, so consumers get plain JS plus one CSS file
 * and do not need vanilla-extract or the DADS token package themselves.
 */
export default defineConfig({
  plugins: [react(), vanillaExtractPlugin({ identifiers: 'short' })],
  css, // hover styles only where the device can hover
  resolve, // '@/' is src
  build: {
    lib: {
      // Two entry points: the components, and the icon set on its own so apps only load the icons they import.
      entry: {
        index: 'src/index.ts',
        icons: 'src/icons/index.ts',
        // Optional adapter. Only projects that import it need react-hook-form installed.
        'react-hook-form': 'src/react-hook-form/index.ts',
        // Optional adapter for projects that already upload with Uppy. Imports nothing from Uppy.
        uppy: 'src/uppy/index.ts',
      },
      formats: ['es'],
      fileName: (_format, entryName) => `${entryName}.js`,
      cssFileName: 'styles',
    },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime', 'react-hook-form'],
      // The components use hooks, so Next.js App Router must treat the bundle as client code.
      output: { banner: "'use client';" },
    },
    sourcemap: true,
    minify: false,
  },
});
