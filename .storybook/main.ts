import type { StorybookConfig } from '@storybook/react-vite';

// vite.config.ts (React + vanilla-extract plugins) is picked up automatically.
/**
 * The published Storybook is made smaller (it is mostly Storybook's own code: 2 MB of it when left
 * as written), but the names of functions and classes are kept, so "Show code" prints <Plus />
 * rather than <o />.
 */
const MINIFY_KEEPING_NAMES = {
  compress: { keepNames: { function: true, class: true } },
  mangle: { keepNames: true },
};

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.tsx'],
  addons: [
    '@storybook/addon-docs',
    '@storybook/addon-a11y',
    // "Form State" panel: live values, errors, dirty and touched fields of a React Hook Form story.
    // A story opts in by calling useFormStateEmitter(form).
    '@canonical/storybook-addon-form-state',
  ],
  viteFinal: (viteConfig) => ({
    ...viteConfig,
    build: {
      ...viteConfig.build,
      rolldownOptions: {
        ...viteConfig.build?.rolldownOptions,
        output: { ...viteConfig.build?.rolldownOptions?.output, minify: MINIFY_KEEPING_NAMES },
      },
    },
  }),
};

export default config;
