import { forwardRef, type ReactNode, type SVGProps } from 'react';

export interface IconProps extends Omit<SVGProps<SVGSVGElement>, 'children'> {
  /**
   * Width and height in px. DADS sizes are 16, 24, 32 and 40 (16 is the minimum, then multiples of 8).
   * The icon always stays square.
   */
  size?: 16 | 24 | 32 | 40 | (number & {});
  /**
   * Say what the icon means when it stands alone with no text next to it.
   * Without a label the icon is treated as decoration and hidden from screen readers.
   */
  label?: string;
}

/**
 * Turns SVG path data into an icon component that follows the library rules:
 * it takes the colour of the surrounding text, stays square, and is hidden from
 * assistive technology unless a `label` is given.
 */
export function createIcon(name: string, viewBox: string, body: ReactNode) {
  const Icon = forwardRef<SVGSVGElement, IconProps>(function Icon(
    { size = 24, label, ...rest },
    ref,
  ) {
    return (
      <svg
        ref={ref}
        width={size}
        height={size}
        viewBox={viewBox}
        fill="currentColor"
        focusable="false"
        role={label ? 'img' : undefined}
        aria-label={label}
        aria-hidden={label ? undefined : true}
        {...rest}
      >
        {body}
      </svg>
    );
  });
  Icon.displayName = name;
  return Icon;
}
