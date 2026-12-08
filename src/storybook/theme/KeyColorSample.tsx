import { Button } from '../../button/Button';
import { Checkbox } from '../../form/checkbox/Checkbox';
import { Radio } from '../../form/radio/Radio';
import { RadioGroup } from '../../form/radio/RadioGroup';
import { vars } from '../../theme/tokens.css';
import * as s from './KeyColors.css';
import { T } from '../T';

const swatches = [
  ['fill', vars.color.key],
  ['fillHover', vars.color.keyHover],
  ['fillActive', vars.color.keyActive],
  ['text', vars.color.keyText],
  ['subtle', vars.color.keySubtle],
  ['subtleActive', vars.color.keySubtleActive],
  ['tint', vars.color.keyTint],
  ['tintActive', vars.color.keyTintActive],
] as const;

export interface KeyColorSampleProps {
  name: string;
}

/** The parts that show the key colour, drawn with whatever key colour surrounds them. */
export function KeyColorSample({ name }: KeyColorSampleProps) {
  return (
    <div className={s.sample}>
      <ul className={s.swatches}>
        {swatches.map(([label, color]) => (
          <li key={label} className={s.swatch}>
            {/* The colour itself is the one value that has to be set per swatch. */}
            <span className={s.chip} style={{ background: color }} />
            <code className={s.swatchName}>{label}</code>
          </li>
        ))}
      </ul>
      <div className={s.controls}>
        <Button>
          <T>Save</T>
        </Button>
        <Button variant="outline">
          <T>Download</T>
        </Button>
        <Button variant="text">
          <T>Cancel</T>
        </Button>
        <Checkbox defaultChecked>
          <T>I agree to the terms of use</T>
        </Checkbox>
      </div>
      <RadioGroup
        legend={<T>Plan</T>}
        orientation="horizontal"
        defaultValue="standard"
        name={`plan-${name}`}
      >
        <Radio value="light">
          <T>Light</T>
        </Radio>
        <Radio value="standard">
          <T>Standard</T>
        </Radio>
        <Radio value="pro">
          <T>Pro</T>
        </Radio>
      </RadioGroup>
    </div>
  );
}
