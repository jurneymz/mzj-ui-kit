import type { ReactNode } from 'react';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { visuallyHidden } from '../theme/VisuallyHidden.css';
import { StepMark } from './StepMark';
import * as s from './StepNavigation.css';

/** Something to say about a step besides where it is in the order. */
export type StepMarkKind = 'error' | 'editing' | 'skipped';

export interface Step {
  /** The name of the step: "Your details". */
  title: ReactNode;
  /**
   * Under the name: one line more, or what is going on in this step (a few `ToolCall`s while an
   * agent works on it).
   */
  description?: ReactNode;
  /**
   * `error`: the step failed and needs attention. `editing`: a finished step is being changed.
   * `skipped`: the step was left out. Left out: done, current or ahead, from `current`.
   */
  state?: StepMarkKind;
}

export type StepState = 'done' | 'current' | 'ahead';
export type StepOrientation = 'horizontal' | 'vertical';

export interface StepItemProps {
  step: Step;
  /** Starting at 1. */
  number: number;
  state: StepState;
  orientation: StepOrientation;
}

/** One step of `StepNavigation`: its number in a circle, its name, and a mark for its state. */
export function StepItem({ step, number, state, orientation }: StepItemProps) {
  const { stepNavigation } = useMessages();

  let ariaCurrent: 'step' | undefined;
  if (state === 'current') ariaCurrent = 'step';

  // What is said about the step comes first; a finished step with nothing said gets its tick.
  let mark: StepMarkKind | 'done' | undefined = step.state;
  if (mark === undefined) {
    if (state === 'done') mark = 'done';
  }

  return (
    <li className={s.step[orientation]} aria-current={ariaCurrent}>
      <span className={s.header[orientation]}>
        <span className={visuallyHidden}>{stepNavigation.step}</span>
        <span className={cx(s.number[state], step.state && s.numberMarked[step.state])}>
          {number}
          {mark && <StepMark kind={mark} />}
        </span>
        <span className={s.title}>{step.title}</span>
      </span>
      {step.description && <div className={s.description}>{step.description}</div>}
    </li>
  );
}
