import type { ReactNode } from 'react';
import { CompleteFillIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { visuallyHidden } from '../theme/VisuallyHidden.css';
import * as s from './StepNavigation.css';

export interface Step {
  /** The name of the step: "Your details". */
  title: ReactNode;
  /** One line more, if the name is not enough. */
  description?: ReactNode;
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

/** One step of `StepNavigation`: its number in a circle, its name, and a tick once it is done. */
export function StepItem({ step, number, state, orientation }: StepItemProps) {
  const { stepNavigation } = useMessages();

  let ariaCurrent: 'step' | undefined;
  if (state === 'current') ariaCurrent = 'step';

  return (
    <li className={s.step[orientation]} aria-current={ariaCurrent}>
      <span className={s.header[orientation]}>
        <span className={visuallyHidden}>{stepNavigation.step}</span>
        <span className={s.number[state]}>
          {number}
          {state === 'done' && (
            <>
              <CompleteFillIcon className={s.tick} />
              <span className={visuallyHidden}>{stepNavigation.done}</span>
            </>
          )}
        </span>
        <span className={s.title}>{step.title}</span>
      </span>
      {step.description && <p className={s.description}>{step.description}</p>}
    </li>
  );
}
