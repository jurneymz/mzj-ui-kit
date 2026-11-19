import * as s from './choice.css';

/** Tick and dash drawn inside the box. CSS shows one of them, depending on the state of the input before it. */
export function CheckboxMark() {
  return (
    <svg className={s.mark} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path className={s.check} d="M5 12.5 10 17.5 19 7.5" />
      <path className={s.dash} d="M6 12h12" />
    </svg>
  );
}
