import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
import { Fieldset } from '../fieldset/Fieldset';
import { RadioGroup } from '../radio/RadioGroup';
import { Radio } from '../radio/Radio';

const meta = {
  title: 'Parts/Form/Checkbox and Radio',
  component: Checkbox,
  args: { children: 'Send me a copy of my answers' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
} satisfies Meta<typeof Checkbox>;
export default meta;
type Story = StoryObj<typeof meta>;

export const SingleCheckbox: Story = {};

export const CheckboxStates: Story = {
  render: () => (
    <div style={{ display: 'grid', justifyItems: 'start' }}>
      <Checkbox defaultChecked>Checked</Checkbox>
      <Checkbox indeterminate>Some selected</Checkbox>
      <Checkbox invalid>Invalid</Checkbox>
      <Checkbox disabled>Disabled</Checkbox>
      <Checkbox disabled defaultChecked>
        Disabled, checked
      </Checkbox>
      <Checkbox size="sm">Small</Checkbox>
      <Checkbox size="lg">Large, for touch screens</Checkbox>
    </div>
  ),
};

export const CheckboxGroup: Story = {
  render: () => (
    <Fieldset legend="How should we contact you?" description="Choose every option that works.">
      <Checkbox name="contact" value="email" defaultChecked>
        Email
      </Checkbox>
      <Checkbox name="contact" value="phone">
        Phone
      </Checkbox>
      <Checkbox name="contact" value="post">
        Post
      </Checkbox>
    </Fieldset>
  ),
};

export const Radios: Story = {
  render: function Radios() {
    const [plan, setPlan] = useState('standard');
    return (
      <RadioGroup legend="Plan" required value={plan} onChange={setPlan}>
        <Radio value="light">Light</Radio>
        <Radio value="standard">Standard</Radio>
        <Radio value="pro">Pro</Radio>
        <Radio value="legacy" disabled>
          Legacy (no longer offered)
        </Radio>
      </RadioGroup>
    );
  },
};

export const RadiosWithError: Story = {
  render: () => (
    <RadioGroup
      legend="Delivery"
      required
      orientation="horizontal"
      error="Choose a delivery method."
    >
      <Radio value="post">Post</Radio>
      <Radio value="pickup">Pick up</Radio>
    </RadioGroup>
  ),
};
