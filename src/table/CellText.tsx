import type { ReactNode } from 'react';
import * as s from './DataTable.css';

/** Two-line cell content: main text with a quieter second line. */
export function CellText({ primary, secondary }: { primary: ReactNode; secondary?: ReactNode }) {
  return (
    <>
      {primary}
      {secondary && <span className={s.secondary}>{secondary}</span>}
    </>
  );
}
