import { cx } from '../theme/cx';
import { StepItem, type Step, type StepOrientation, type StepState } from './StepItem';
import * as s from './StepNavigation.css';

export interface StepNavigationProps {
  /** What the steps are for, for screen readers: "Steps of the application". */
  label: string;
  steps: Step[];
  /**
   * The step being worked on, starting at 0. The steps before it are done, the steps after it are
   * still ahead. Give the number of steps (`steps.length`) when everything is done.
   */
  current: number;
  /** `horizontal` (default) for a few short steps; `vertical` for many, for long names, for a narrow place. */
  orientation?: StepOrientation;
  className?: string;
}

function stateOf(index: number, current: number): StepState {
  if (index < current) return 'done';
  if (index === current) return 'current';
  return 'ahead';
}

/**
 * Where the person is in a task with several steps: a form over several pages, an agent working
 * through a plan. It shows the steps; it does not move between them. Keep `current` in the app.
 */
export function StepNavigation({
  label,
  steps,
  current,
  orientation = 'horizontal',
  className,
}: StepNavigationProps) {
  // Across, a row too long for its place scrolls sideways. The keyboard reaches that scrolling
  // with Tab, which is why the row can be focused and has a name. Down, nothing scrolls.
  let scrolling: { role: 'region'; 'aria-label': string; tabIndex: 0 } | undefined;
  if (orientation === 'horizontal')
    scrolling = { role: 'region', 'aria-label': label, tabIndex: 0 };

  return (
    <div className={cx(s.root[orientation], className)} {...scrolling}>
      <ol className={s.list[orientation]} aria-label={label}>
        {steps.map((step, index) => (
          <StepItem
            key={index}
            step={step}
            number={index + 1}
            state={stateOf(index, current)}
            orientation={orientation}
          />
        ))}
      </ol>
    </div>
  );
}
