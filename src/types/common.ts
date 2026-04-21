export type Maybe<T> = T | null | undefined;

export type Nullable<T> = T | null;

export type Dict<T = unknown> = Record<string, T>;

export type ISODateString = string;

export interface ListParams {
  page?: number;
  size?: number;
  search?: string;
  sort_by?: string;
  sort_order?: 'asc' | 'desc';
  [key: string]: unknown;
}
