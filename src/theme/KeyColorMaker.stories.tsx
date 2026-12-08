import type { Meta, StoryObj } from '@storybook/react-vite';
import { KeyColorMaker } from '@/samples/theme/KeyColorMaker';

/**
 * Choose one colour in the Controls panel: hover, active, text and the pale backgrounds are made from it.
 * A colour too light for white text is darkened just enough to stay readable (4.5:1).
 * To try a colour on any other story, use the colour picker in the toolbar.
 */
const meta = {
  title: 'Theme/Key colour maker',
  component: KeyColorMaker,
  // The story sets its own key colour, so the toolbar switch is ignored here.
  parameters: { keyColor: 'fixed' },
  argTypes: {
    fill: {
      control: { type: 'color', presetColors: ['#0f766e', '#e11d48', '#ff6600', '#6d28d9'] },
    },
  },
  args: { fill: '#0f766e' },
} satisfies Meta<typeof KeyColorMaker>;
export default meta;
export const Playground: StoryObj<typeof meta> = {};
