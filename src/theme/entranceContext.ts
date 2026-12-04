import { createContext, type RefObject } from 'react';

/**
 * Whether the list around a part was already on the page. A part reads it once, when it is put
 * on the page: what arrives with its list is simply there, what is added later moves in.
 */
export const EntranceContext = createContext<RefObject<boolean> | null>(null);
