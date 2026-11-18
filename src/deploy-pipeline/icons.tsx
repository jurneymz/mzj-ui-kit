import type { SVGProps } from 'react';

const base = {
  width: 16,
  height: 16,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.9,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
} as const;
type IconProps = SVGProps<SVGSVGElement>;

export const HammerIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="m4 20 8.5-8.500M11 7l6 6M13.5 4.500l6 6-3 3-6-6 3-3ZM4 20l-.5 1.500M4 20l1.5.5" /></svg>
);
export const SparklesIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M14 4c.6 3.6 2.4 5.4 6 6-3.6.6-5.4 2.4-6 6-.6-3.6-2.4-5.4-6-6 3.6-.6 5.4-2.4 6-6ZM6 3c.2 1.5.9 2.2 2.4 2.400C6.9 5.6 6.2 6.3 6 7.8 5.8 6.3 5.1 5.6 3.6 5.4 5.1 5.2 5.8 4.5 6 3ZM7 15c.2 1.7 1 2.5 2.7 2.700C8 17.9 7.2 18.7 7 20.400c-.2-1.7-1-2.5-2.7-2.700C6 17.5 6.8 16.7 7 15Z" /></svg>
);
export const EyeIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z" /><circle cx="12" cy="12" r="2.8" /></svg>
);
export const CloudIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M7 18.500a4 4 0 0 1-.6-7.960 5.5 5.5 0 0 1 10.7 1.060A3.5 3.5 0 0 1 17 18.500H7Z" /></svg>
);
export const PlayIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M7.5 5.500v13l10.5-6.5-10.5-6.500Z" /></svg>
);
export const RedoIcon = (p: IconProps) => (
  <svg {...base} {...p}><path d="M4.5 12a7.5 7.5 0 1 0 2.4-5.500M4.5 4.500v4h4" /></svg>
);
export const CheckIcon = (p: IconProps) => (
  <svg {...base} strokeWidth={3} {...p}><path d="m6 12.5 4 4 8-9" /></svg>
);
