/**
 * Lets TypeScript accept `import './x.css'`. Vite's own types (`vite/client` in tsconfig.json) already
 * say this, but an editor that runs its own TypeScript does not always load them.
 */
declare module '*.css';
