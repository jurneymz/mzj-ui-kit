import babelParser from '@babel/eslint-parser';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import reactHooks from 'eslint-plugin-react-hooks';

/**
 * Lint = the React team's own rules, not house opinions.
 * - react-hooks "recommended": Rules of Hooks, effect dependencies, and the React Compiler checks
 *   (no reading or writing refs during render, no setState straight inside an effect, components stay pure).
 * - jsx-a11y "recommended": accessibility mistakes that can be seen in the markup. The axe audit
 *   (`pnpm audit:a11y`) covers what only shows up in a rendered page.
 * Formatting is Prettier's job and types are tsc's, so neither is repeated here.
 * Parsing goes through Babel because typescript-eslint does not support TypeScript 7 yet.
 */
export default [
  {
    ignores: [
      'dist',
      'storybook-static',
      'node_modules',
      'src/icons/generated.tsx',
      'src/icons/catalog.ts',
    ],
  },
  {
    files: ['src/**/*.{ts,tsx}', '.storybook/**/*.{ts,tsx}'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          presets: [['@babel/preset-react', { runtime: 'automatic' }], '@babel/preset-typescript'],
        },
      },
    },
    plugins: { 'react-hooks': reactHooks, 'jsx-a11y': jsxA11y },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
    },
  },
];
