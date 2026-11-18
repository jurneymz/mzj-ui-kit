import type { ComponentPropsWithoutRef } from 'react';
import * as s from './StageList.css';

/** Vertical list of <StageRow>. */
export function StageList({ className, ...rest }: ComponentPropsWithoutRef<'ol'>) {
  return <ol className={[s.list, className].filter(Boolean).join(' ')} {...rest} />;
}
