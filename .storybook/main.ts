import type { StorybookConfig } from '@storybook/react-vite';

// vite.config.ts (React + vanilla-extract plugins) is picked up automatically.
const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.tsx'],
  addons: ['@storybook/addon-docs', '@storybook/addon-a11y'],
};

export default config;
