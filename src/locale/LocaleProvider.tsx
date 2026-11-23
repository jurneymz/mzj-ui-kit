import type { ReactNode } from 'react';
import { en } from './en';
import { ja } from './ja';
import { LocaleContext } from './LocaleContext';
import type { Messages } from './messages';

const builtIn = { en, ja };

export type Locale = keyof typeof builtIn;

export interface LocaleProviderProps {
  /** 'en', 'ja', or your own complete set of messages for another language. */
  locale: Locale | Messages;
  children: ReactNode;
}

/**
 * Sets the language of the text the components write themselves ("Required", "Choose files", ...).
 * Your own labels and messages are yours to translate; this only covers what the library supplies.
 * Remember to set `lang` on `<html>` as well, so screen readers pronounce the page correctly.
 */
export function LocaleProvider({ locale, children }: LocaleProviderProps) {
  const messages = typeof locale === 'string' ? builtIn[locale] : locale;
  return <LocaleContext.Provider value={messages}>{children}</LocaleContext.Provider>;
}
