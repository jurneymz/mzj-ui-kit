import type { ReactNode } from 'react';
import * as st from '@/storybook/story.css';

export interface SampleThumbnailProps {
  /** An icon to stand in for a picture. */
  icon: ReactNode;
}

/**
 * Stands in for a picture in the stories: an icon on grey. An app gives `Card` a real
 * `<img src="..." alt="" />` instead.
 */
export function SampleThumbnail({ icon }: SampleThumbnailProps) {
  return (
    <div className={st.sampleThumbnail} aria-hidden="true">
      {icon}
    </div>
  );
}
