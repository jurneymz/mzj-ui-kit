import * as s from './Card.css';

export interface CardDescriptionProps {
  children: string;
}

/**
 * The description of a `Card`, right under the title. It shows up to three lines and then ends
 * in an ellipsis; the whole of it stays in `title`, for a pointer that rests on it.
 */
export function CardDescription({ children }: CardDescriptionProps) {
  return (
    <p className={s.description} title={children} data-cut="intended">
      {children}
    </p>
  );
}
