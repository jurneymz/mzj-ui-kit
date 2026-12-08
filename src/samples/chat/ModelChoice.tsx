import { useState, type ChangeEvent } from 'react';
import { FormField } from '@/form/field/FormField';
import { Select } from '@/form/select/Select';
import { Switch } from '@/form/switch/Switch';
import * as st from '@/storybook/story.css';
import { T } from '@/storybook/T';

/**
 * How to answer, chosen above the composer: which model, and whether it may search. Built from
 * `Select` (three choices are few enough to scan) and `Switch`. The names are made up.
 */
export function ModelChoice() {
  const [model, setModel] = useState('balanced');
  const handleModel = (event: ChangeEvent<HTMLSelectElement>) => setModel(event.target.value);

  return (
    <div className={st.modelChoice}>
      <FormField label={<T>Model</T>} labelSize="sm">
        <Select size="sm" value={model} onChange={handleModel}>
          <option value="fast">
            <T>Fast</T>
          </option>
          <option value="balanced">
            <T>Balanced</T>
          </option>
          <option value="careful">
            <T>Careful</T>
          </option>
        </Select>
      </FormField>
      <Switch defaultChecked>
        <T>Search the application guide</T>
      </Switch>
    </div>
  );
}
