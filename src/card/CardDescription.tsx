import * as s from './Card.css';
import { useFitLines } from './useFitLines';

export interface CardDescriptionProps {
  children: string;
}

/** The last step of `descriptionText`. */
const SMALLEST = 1;

/**
 * The description of a `Card`. It starts right under the title and has whatever room the title
 * leaves. A long one is set smaller, then cut off at the last line that fits; the whole of it
 * stays in `title`, for a pointer that rests on it.
 */
export function CardDescription({ children }: CardDescriptionProps) {
  const { roomRef, textRef, step } = useFitLines(children, SMALLEST);
  const size = step === 0 ? s.descriptionText[0] : s.descriptionText[1];

  return (
    <div ref={roomRef} className={s.description} title={children}>
      <p ref={textRef} className={size} data-cut="intended">
        {children}
      </p>
    </div>
  );
}
