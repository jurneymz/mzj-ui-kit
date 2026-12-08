import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Checkbox } from './Checkbox';
import { Fieldset } from '@/form/fieldset/Fieldset';
import { RadioGroup } from '@/form/radio/RadioGroup';
import { Radio } from '@/form/radio/Radio';
import { T } from '@/storybook/T';
import * as st from '@/storybook/story.css';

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
    <div className={st.choices}>
      <Checkbox defaultChecked>
        <T>Checked</T>
      </Checkbox>
      <Checkbox indeterminate>
        <T>Some selected</T>
      </Checkbox>
      <Checkbox invalid>
        <T>Invalid</T>
      </Checkbox>
      <Checkbox disabled>
        <T>Disabled</T>
      </Checkbox>
      <Checkbox disabled defaultChecked>
        <T>Disabled, checked</T>
      </Checkbox>
      <Checkbox size="sm">
        <T>Small</T>
      </Checkbox>
      <Checkbox size="lg">
        <T>Large, for touch screens</T>
      </Checkbox>
    </div>
  ),
};

export const CheckboxGroup: Story = {
  render: () => (
    <Fieldset
      legend={<T>How should we contact you?</T>}
      description={<T>Choose every option that works.</T>}
    >
      <Checkbox name="contact" value="email" defaultChecked>
        <T>Email</T>
      </Checkbox>
      <Checkbox name="contact" value="phone">
        <T>Phone</T>
      </Checkbox>
      <Checkbox name="contact" value="post">
        <T>Post</T>
      </Checkbox>
    </Fieldset>
  ),
};

export const Radios: Story = {
  render: function Radios() {
    const [plan, setPlan] = useState('standard');
    return (
      <RadioGroup legend={<T>Plan</T>} required value={plan} onChange={setPlan}>
        <Radio value="light">
          <T>Light</T>
        </Radio>
        <Radio value="standard">
          <T>Standard</T>
        </Radio>
        <Radio value="pro">
          <T>Pro</T>
        </Radio>
        <Radio value="legacy" disabled>
          <T>Legacy (no longer offered)</T>
        </Radio>
      </RadioGroup>
    );
  },
};

export const RadiosWithError: Story = {
  render: () => (
    <RadioGroup
      legend={<T>Delivery</T>}
      required
      orientation="horizontal"
      error={<T>Choose a delivery method.</T>}
    >
      <Radio value="post">
        <T>Post</T>
      </Radio>
      <Radio value="pickup">
        <T>Pick up</T>
      </Radio>
    </RadioGroup>
  ),
};
