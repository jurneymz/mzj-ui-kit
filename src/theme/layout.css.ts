import { createVar } from '@vanilla-extract/css';

/**
 * How far from the top of the window a sticky element must stop, because something fixed is above
 * it. `AppShell` sets it to the height of its header; without a shell it is 0.
 */
export const stickyTop = createVar();
