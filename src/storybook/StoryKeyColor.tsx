import { useEffect, type ReactNode } from 'react';
import { paintKeyColor } from './storyKeyColor';

/** Paints the page in the key colour picked in the toolbar. Renders its children as they are. */
export function StoryKeyColor({ chosen, children }: { chosen: string; children: ReactNode }) {
  useEffect(() => {
    paintKeyColor(chosen);
  }, [chosen]);

  return children;
}
