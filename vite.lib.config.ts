import { vanillaExtractPlugin } from '@vanilla-extract/vite-plugin';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

/**
 * Library build. Compiles vanilla-extract ahead of time, so consumers get plain JS plus one CSS file
 * and do not need vanilla-extract or the DADS token package themselves.
 */
export default defineConfig({
  plugins: [react(), vanillaExtractPlugin({ identifiers: 'short' })],
  build: {
    lib: { entry: 'src/index.ts', formats: ['es'], fileName: 'index', cssFileName: 'styles' },
    rollupOptions: {
      external: ['react', 'react-dom', 'react/jsx-runtime'],
      // The components use hooks, so Next.js App Router must treat the bundle as client code.
      output: { banner: "'use client';" },
    },
    sourcemap: true,
    minify: false,
  },
});
