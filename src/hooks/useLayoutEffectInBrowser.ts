import { useEffect, useLayoutEffect } from 'react';

/**
 * `useLayoutEffect` in a browser: the effect runs before the page is painted, so what it
 * measures and changes is never seen half done. On a server there is no layout to measure, and
 * React 18 warns about `useLayoutEffect` there, so this is `useEffect` (which does not run on a
 * server either).
 */
export const useLayoutEffectInBrowser = typeof window === 'undefined' ? useEffect : useLayoutEffect;
