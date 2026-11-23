import { createContext, useContext } from 'react';
import { en } from './en';
import type { Messages } from './messages';

/** English unless a `LocaleProvider` above says otherwise, so components work with no setup. */
export const LocaleContext = createContext<Messages>(en);

/** The built-in text of the current locale. */
export const useMessages = () => useContext(LocaleContext);
