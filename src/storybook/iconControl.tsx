import type { Decorator } from '@storybook/react-vite';
import type { ReactNode } from 'react';

/**
 * Storybook control for a prop that takes an icon (any React node).
 *
 * Without this, Storybook shows the raw React element object in the Controls panel.
 * With it, the panel shows a dropdown of icon names. The story's arg holds the name,
 * and the decorator swaps it for the real element just before rendering.
 * The component prop itself still accepts any node.
 *
 * Usage in a story file:
 *   const icon = iconArg('icon', { Link: <LinkIcon />, Inbox: <InboxIcon /> });
 *   const meta = { argTypes: { ...icon.argTypes }, decorators: [icon.decorator], args: { icon: 'Link' } };
 */
export function iconArg(prop: string, icons: Record<string, ReactNode>, { allowNone = true } = {}) {
  const byName: Record<string, ReactNode> = allowNone ? { None: undefined, ...icons } : icons;
  const decorator: Decorator = (Story, context) => {
    const value = context.args[prop];
    if (typeof value !== 'string') return <Story />;
    if (!(value in byName)) return <Story />;
    return <Story args={{ ...context.args, [prop]: byName[value] }} />;
  };
  return {
    argTypes: {
      [prop]: {
        control: { type: 'select' as const },
        options: Object.keys(byName),
        table: { type: { summary: 'ReactNode' } },
      },
    },
    decorator,
  };
}
