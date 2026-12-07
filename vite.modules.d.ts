// A PostCSS plugin that ships no types of its own. Called with no options in vite.shared.ts.
declare module 'postcss-hover-media-feature' {
  import type { AcceptedPlugin } from 'postcss';
  export default function hoverOnlyWhereItExists(): AcceptedPlugin;
}
