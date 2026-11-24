import { type ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './PipelineCard.css';

/** Grey outer shell. Put a header, panels and a footer inside. */
export function PipelineCard({ className, ...rest }: ComponentPropsWithoutRef<'section'>) {
  return <section className={cx(s.root, className)} {...rest} />;
}
