import { useEffect, type ReactNode } from 'react';
import { paintKeyColor } from './paintKeyColor';

export interface StoryKeyColorProps {
  chosen: string;
  children: ReactNode;
}

/** Paints the page in the key colour picked in the toolbar. Renders its children as they are. */
export function StoryKeyColor({ chosen, children }: StoryKeyColorProps) {
  useEffect(() => {
    paintKeyColor(chosen);
  }, [chosen]);

  return children;
}
