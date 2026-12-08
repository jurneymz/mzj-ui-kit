import type { Meta, StoryObj } from '@storybook/react-vite';
import { FocusColorSample } from '../storybook/theme/FocusColorSample';

/**
 * The colours of the focus indicator. Press Tab to see it. Left alone it follows the key colour;
 * `FocusColorScope` sets it for the app or for a part of a page:
 * `<FocusColorScope color="#0f766e">` makes the line, the ring and the ground from one colour;
 * `color={focusColors.dads}` is the DADS black and yellow.
 */
const meta = {
  title: 'Theme/Focus colours',
  component: FocusColorSample,
  argTypes: { colors: { control: 'inline-radio', options: ['key', 'dads', 'own'] } },
} satisfies Meta<typeof FocusColorSample>;
export default meta;
type Story = StoryObj<typeof meta>;

export const FollowsTheKeyColour: Story = {};
export const Dads: Story = { args: { colors: 'dads' } };
export const Own: Story = { args: { colors: 'own' } };
