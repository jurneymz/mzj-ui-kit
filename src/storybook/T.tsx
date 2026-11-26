import { useContext } from 'react';
import { StoryLocaleContext, translate } from './storyLocale';

export interface TProps {
  children: string;
}

/**
 * Story text that follows the language picked in the Storybook toolbar.
 * Write the English as the child: <T>Save</T>. The Japanese comes from storyDictionary.ts,
 * and `pnpm lint` fails for text that has no entry there (scripts/check-story-text.cjs).
 */
export function T({ children }: TProps) {
  return translate(children, useContext(StoryLocaleContext));
}
