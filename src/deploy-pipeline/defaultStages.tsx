import { BuildIcon, CloudIcon, ScienceIcon, VisibilityIcon } from '../icons';
import type { LogEntry, Stage } from './types';

const lines = (command: string, steps: string[], success: string): LogEntry[] => [
  { kind: 'command', text: command },
  ...steps.map((text) => ({ kind: 'step' as const, text })),
  { kind: 'success', text: success },
];

/** Four sample stages with timings and log lines. */
export const defaultStages: Stage[] = [
  {
    id: 'build',
    label: 'Build',
    duration: 2,
    icon: <BuildIcon />,
    log: lines(
      'pnpm install',
      [
        'resolved 312 packages',
        'linked deps in 1.4s',
        'compiling 1,204 modules',
        'bundling for production',
      ],
      'compiled in 2.0s',
    ),
  },
  {
    id: 'test',
    label: 'Test',
    duration: 2.5,
    icon: <ScienceIcon />,
    log: lines(
      'vitest run',
      ['142 specs · 8 files', 'type-check clean', 'coverage 94.2%', '0 flaky · 0 skipped'],
      '142 passed',
    ),
  },
  {
    id: 'preview',
    label: 'Preview',
    duration: 1.5,
    icon: <VisibilityIcon />,
    log: lines(
      'deploy --preview',
      [
        'uploading 18 assets',
        'building edge functions',
        'warming 6 regions',
        'assigning preview URL',
      ],
      'preview-q4nz.example.com live',
    ),
  },
  {
    id: 'production',
    label: 'Production',
    duration: 2,
    icon: <CloudIcon />,
    log: lines(
      'deploy --prod',
      [
        'running smoke checks',
        'migrating 3 records',
        'flushing edge cache',
        'routing 100% traffic',
      ],
      'live · 23 regions',
    ),
  },
];
