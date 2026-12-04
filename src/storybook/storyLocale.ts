import { createContext, useCallback, useContext } from 'react';
import { storyDictionary, type StoryText } from './storyDictionary';

export type StoryLocale = 'en' | 'ja';

/** Set by the decorator in .storybook/preview.tsx from the toolbar. */
export const StoryLocaleContext = createContext<StoryLocale>('en');

const dictionary: Record<string, string> = storyDictionary;

/** English in, the story language out. Text with no entry in the dictionary stays English. */
export function translate(text: string, locale: StoryLocale): string {
  if (locale === 'en') return text;
  return dictionary[text] ?? text;
}

/** Translates story text. It only takes text that is in the dictionary. */
export type TranslateStoryText = (text: StoryText) => string;

/** For story components: const t = useStoryText(); then t('Save'). */
export function useStoryText(): TranslateStoryText {
  const locale = useContext(StoryLocaleContext);
  // The same function until the language changes, so it can be a dependency of `useCallback`.
  return useCallback((text: StoryText) => translate(text, locale), [locale]);
}

/**
 * Translates the string args of a story (label, children, description...), leaving everything else alone.
 * Args are not type-checked against the dictionary: one with no entry stays English.
 */
export function translateArgs<A extends Record<string, unknown>>(args: A, locale: StoryLocale): A {
  if (locale === 'en') return args;
  const entries = Object.entries(args).map(([key, value]) => [
    key,
    typeof value === 'string' ? translate(value, locale) : value,
  ]);
  return Object.fromEntries(entries) as A;
}
