import { useLayoutEffect, useRef, useState, type ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './PipelineCard.css';

/** Grey outer shell. Put a header, panels and a footer inside. */
export function PipelineCard({ className, ...rest }: ComponentPropsWithoutRef<'section'>) {
  return <section className={cx(s.card, className)} {...rest} />;
}

export interface PanelProps extends ComponentPropsWithoutRef<'div'> {
  /**
   * Slides to the new height when the content changes size.
   * The height is measured from the content, so text that wraps or is enlarged is never cut off.
   */
  animateHeight?: boolean;
}

/** White rounded surface. */
export function Panel({ className, animateHeight, style, children, ...rest }: PanelProps) {
  const content = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState<number>();

  useLayoutEffect(() => {
    const el = content.current;
    if (!animateHeight || !el) return;
    const measure = () => setHeight(el.offsetHeight);
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [animateHeight]);

  return (
    <div
      className={cx(s.panel, className)}
      style={{ height: animateHeight ? height : undefined, ...style }}
      {...rest}
    >
      <div ref={content}>{children}</div>
    </div>
  );
}
