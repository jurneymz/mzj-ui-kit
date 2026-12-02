import * as s from './Card.css';
import { useFitStep } from './useFitStep';

export interface CardDescriptionProps {
  children: string;
}

/** The last step of `descriptionText`. */
const SMALLEST = 1;

/**
 * The description of a `Card`, in a room of a set height. A long one is set smaller, then cut off;
 * the whole of it stays in `title`, for a pointer that rests on it.
 */
export function CardDescription({ children }: CardDescriptionProps) {
  const { ref, step } = useFitStep<HTMLParagraphElement>(children, SMALLEST);
  const size = step === 0 ? s.descriptionText[0] : s.descriptionText[1];

  return (
    <div className={s.description} title={children}>
      <p ref={ref} className={size} data-cut="intended">
        {children}
      </p>
    </div>
  );
}
