import type { ComponentPropsWithoutRef } from 'react';
import { Button } from '../button/Button';
import { ArrowLeftIcon, ArrowRightIcon } from '../icons';
import { useMessages } from '../locale/LocaleContext';
import { cx } from '../theme/cx';
import { visuallyHidden } from '../theme/VisuallyHidden.css';
import * as s from './Pagination.css';

export interface PaginationProps extends Omit<ComponentPropsWithoutRef<'nav'>, 'children'> {
  /** The page being shown, starting at 1. Keep it in the app: state, a store or the URL. */
  page: number;
  /** How many pages there are. */
  pageCount: number;
  onPageChange: (page: number) => void;
}

/**
 * Moves through the pages of a list or a table: "Previous", where you are ("3 / 10"), "Next".
 * It follows the DADS page navigation, which has no row of page numbers. It keeps no state.
 */
export function Pagination({ page, pageCount, onPageChange, className, ...rest }: PaginationProps) {
  const { pagination } = useMessages();

  const handlePrevious = () => onPageChange(page - 1);
  const handleNext = () => onPageChange(page + 1);

  return (
    <nav aria-label={pagination.label} className={cx(s.root, className)} {...rest}>
      <Button variant="text" icon={<ArrowLeftIcon />} disabled={page <= 1} onClick={handlePrevious}>
        {pagination.previous}
      </Button>
      <span className={s.counter}>
        <span aria-hidden="true">
          {page} / {pageCount}
        </span>
        <span className={visuallyHidden} role="status">
          {pagination.status(page, pageCount)}
        </span>
      </span>
      <Button variant="text" disabled={page >= pageCount} onClick={handleNext}>
        {pagination.next}
        <ArrowRightIcon />
      </Button>
    </nav>
  );
}
