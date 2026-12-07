// With its extension: the unit test runs this file in Node, which wants to be told.
import { fileExtension, normalizeFileName } from './fileName.ts';
import type { RejectReason, Rejection, UploadItem } from './types';

/** What a list of uploads takes. Left out: any type, any size, any number. */
export interface FileRules {
  /** Same syntax as the `accept` attribute: ".pdf,image/*,application/zip". */
  accept?: string;
  /** Largest file allowed, in bytes. */
  maxSize?: number;
  /** Most files allowed in the list. */
  maxFiles?: number;
}

/** The sentences for a file that is refused. */
export interface RefusalWords {
  type: (name: string) => string;
  size: (name: string, maxSize: number) => string;
  count: (maxFiles: number) => string;
  duplicate: (name: string) => string;
}

export interface SortedFiles<R> {
  /** Taken into the list, waiting to be sent. */
  accepted: UploadItem<R>[];
  /** Refused, each with the reason as a sentence. */
  rejected: Rejection[];
}

/** One entry of `accept` against a file: ".pdf", "image/*" or "application/zip". */
function matches(file: File, entry: string): boolean {
  const type = file.type.toLowerCase();
  if (entry.startsWith('.')) return fileExtension(file.name) === entry;
  if (entry.endsWith('/*')) return type.startsWith(entry.slice(0, -1));
  return type === entry;
}

function accepts(file: File, accept: string | undefined): boolean {
  if (!accept) return true;
  const entries = accept.split(',').map((entry) => entry.trim().toLowerCase());
  return entries.filter(Boolean).some((entry) => matches(file, entry));
}

/** The same file picked twice: same name, size and date. */
function sameFile(a: File, b: File): boolean {
  if (a.name !== b.name) return false;
  if (a.size !== b.size) return false;
  return a.lastModified === b.lastModified;
}

let counter = 0;
function newId(): string {
  const hasUuid = typeof crypto !== 'undefined' && 'randomUUID' in crypto;
  if (hasUuid) return crypto.randomUUID();
  counter += 1;
  return `file-${Date.now()}-${counter}`;
}

interface Refusal {
  reason: RejectReason;
  message: string;
}

/** Why this file is not taken, or undefined when nothing is wrong with it. The first reason that applies. */
function refusalOf<R>(
  file: File,
  name: string,
  already: UploadItem<R>[],
  rules: FileRules,
  words: RefusalWords,
): Refusal | undefined {
  if (!accepts(file, rules.accept)) return { reason: 'type', message: words.type(name) };

  const sizeLimit = rules.maxSize ?? Infinity;
  if (file.size > sizeLimit) return { reason: 'size', message: words.size(name, sizeLimit) };

  const isThere = already.some((item) => sameFile(item.file, file));
  if (isThere) return { reason: 'duplicate', message: words.duplicate(name) };

  return undefined;
}

/**
 * Sorts the files a person picked into those the list takes and those it refuses.
 * `current` is what is in the list already. Files that are one too many are not refused one by
 * one: there is a single message for all of them.
 */
export function sortFiles<R>(
  incoming: readonly File[],
  current: UploadItem<R>[],
  rules: FileRules,
  words: RefusalWords,
): SortedFiles<R> {
  const accepted: UploadItem<R>[] = [];
  const rejected: Rejection[] = [];
  const fileLimit = rules.maxFiles ?? Infinity;
  let tooMany = false;

  for (const file of incoming) {
    const name = normalizeFileName(file.name);
    const already = [...current, ...accepted];

    const refusal = refusalOf(file, name, already, rules, words);
    if (refusal) {
      rejected.push({ name, ...refusal });
      continue;
    }
    if (already.length >= fileLimit) {
      tooMany = true;
      continue;
    }
    accepted.push({ id: newId(), file, name, status: 'queued', progress: 0 });
  }

  if (tooMany) rejected.push({ name: '', reason: 'count', message: words.count(fileLimit) });
  return { accepted, rejected };
}
