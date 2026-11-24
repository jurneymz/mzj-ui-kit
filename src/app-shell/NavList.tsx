import type { ComponentPropsWithoutRef } from 'react';
import { cx } from '../theme/cx';
import * as s from './NavList.css';

/** The list of destinations in the sidebar of `AppShell`. Put `NavItem`s inside. */
export function NavList({ className, ...rest }: ComponentPropsWithoutRef<'ul'>) {
  return <ul className={cx(s.root, className)} {...rest} />;
}
