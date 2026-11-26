import type { ReactNode } from 'react';
import * as s from './DataTable.css';

export interface CellTextProps {
  primary: ReactNode;
  secondary?: ReactNode;
}

/** Two-line cell content: main text with a quieter second line. */
export function CellText({ primary, secondary }: CellTextProps) {
  return (
    <>
      {primary}
      {secondary && <span className={s.secondary}>{secondary}</span>}
    </>
  );
}
