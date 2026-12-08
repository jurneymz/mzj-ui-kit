import type { Meta, StoryObj } from '@storybook/react-vite';
import { DeployPipeline } from './DeployPipeline';

const meta = {
  title: 'Examples/Screens/Deploy pipeline',
  component: DeployPipeline,
  args: { title: 'Deploy Pipeline', branch: 'main', sha: 'a3f7c1d' },
  // `stages` holds icon elements, so it has no control.
  argTypes: { stages: { control: false } },
  parameters: { docs: { source: { code: '<DeployPipeline branch="main" sha="a3f7c1d" />' } } },
} satisfies Meta<typeof DeployPipeline>;
export default meta;

/** Press "Deploy" to run the four stages. */
export const Idle: StoryObj<typeof meta> = {};
