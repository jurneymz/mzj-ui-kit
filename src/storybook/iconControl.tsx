import type { ReactNode } from 'react';

/**
 * Storybook control for a prop that takes an icon (any React node).
 *
 * Without this, Storybook shows the raw React element object in the Controls panel.
 * With it, the panel shows a dropdown of icon names, and the chosen name is swapped for the
 * real element before the story renders. The prop itself still accepts any node.
 *
 * Usage in a story file:
 *   argTypes: { icon: iconControl({ Link: <LinkGlyph />, Mail: <MailGlyph /> }) },
 *   args: { icon: 'Link' },
 */
export function iconControl(icons: Record<string, ReactNode>, { allowNone = true } = {}) {
  const mapping: Record<string, ReactNode> = allowNone ? { None: undefined, ...icons } : icons;
  return {
    control: { type: 'select' as const },
    options: Object.keys(mapping),
    mapping,
    table: { type: { summary: 'ReactNode' } },
  };
}
