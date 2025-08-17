import { SortOrder } from './types';

export function compare<T extends string | number | Date>(
  a: T,
  b: T,
  order: SortOrder
): number {
  const v = a < b ? -1 : a > b ? 1 : 0;
  return order === 'asc' ? v : -v;
}
