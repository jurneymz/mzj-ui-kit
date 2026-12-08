import babelParser from '@babel/eslint-parser';
import jsxA11y from 'eslint-plugin-jsx-a11y';
import react from 'eslint-plugin-react';
import reactHooks from 'eslint-plugin-react-hooks';

/**
 * Lint = the React team's own rules, not house opinions.
 * - react-hooks "recommended": Rules of Hooks, effect dependencies, and the React Compiler checks
 *   (no reading or writing refs during render, no setState straight inside an effect, components stay pure).
 * - jsx-a11y "recommended": accessibility mistakes that can be seen in the markup. The axe audit
 *   (`pnpm audit:a11y`) covers what only shows up in a rendered page.
 * - react/no-multi-comp: the one house rule. A file holds one component.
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
    files: ['src/**/*.{ts,tsx}', '.storybook/**/*.{ts,tsx}', 'examples/**/*.ts', 'tests/**/*.ts'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          presets: [['@babel/preset-react', { runtime: 'automatic' }], '@babel/preset-typescript'],
        },
      },
    },
    plugins: { react, 'react-hooks': reactHooks, 'jsx-a11y': jsxA11y },
    settings: { react: { version: 'detect' } },
    rules: {
      ...reactHooks.configs.recommended.rules,
      ...jsxA11y.configs.recommended.rules,
      // The layout effect of this library (src/hooks/useLayoutEffectInBrowser.ts) is checked like React's own.
      'react-hooks/exhaustive-deps': ['error', { additionalHooks: 'useLayoutEffectInBrowser' }],
      // One component per file: the file name tells you what is inside, and nothing hides below the fold.
      'react/no-multi-comp': 'error',
    },
  },
];
