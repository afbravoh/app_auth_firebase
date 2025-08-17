import { SortOrder } from './types';

export const compare = (a: any, b: any, order: SortOrder) => {
  const v = a < b ? -1 : a > b ? 1 : 0;
  return order === 'asc' ? v : -v;
};
