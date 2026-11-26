import { useEffect, type ReactNode } from 'react';
import { LocaleProvider } from '../locale/LocaleProvider';
import { StoryLocaleContext, type StoryLocale } from './storyLocale';

export interface StoryLocaleFrameProps {
  locale: StoryLocale;
  children: ReactNode;
}

/** Wraps a story in the language picked in the toolbar: the components' own text and the sample text. */
export function StoryLocaleFrame({ locale, children }: StoryLocaleFrameProps) {
  // Screen readers and the browser pick pronunciation and glyphs from the page language.
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  return (
    <LocaleProvider locale={locale}>
      <StoryLocaleContext.Provider value={locale}>{children}</StoryLocaleContext.Provider>
    </LocaleProvider>
  );
}
