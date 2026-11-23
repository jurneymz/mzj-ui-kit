import { useStoryText } from './storyLocale';

/**
 * Story text that follows the language picked in the Storybook toolbar.
 * Write the English as the child: <T>Save</T>. The Japanese comes from storyDictionary.ts.
 */
export function T({ children }: { children: string }) {
  return useStoryText()(children);
}
