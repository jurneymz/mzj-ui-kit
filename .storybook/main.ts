import type { StorybookConfig } from '@storybook/react-vite';

// vite.config.ts (React + vanilla-extract plugins) is picked up automatically.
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
  // Keep component names readable in the published Storybook, so "Show code" prints <Plus /> rather than <o />.
  viteFinal: (viteConfig) => ({ ...viteConfig, build: { ...viteConfig.build, minify: false } }),
};

export default config;
