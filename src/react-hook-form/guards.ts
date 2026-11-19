import { createContext } from 'react';

/**
 * Checks that must pass before the form is validated at all, whatever resolver is in use.
 * `RhfFileUpload` uses it so a form cannot be sent while a file is still uploading.
 */
export type Guard = () => string | undefined;

export const GuardContext = createContext<Map<string, Guard> | null>(null);
