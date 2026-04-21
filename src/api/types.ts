export interface PaginatedResponse<T> {
  items: T[];
  total: number;
  page: number;
  size: number;
  pages: number;
}

export interface ApiError {
  code: string;
  message: string;
  status: number;
  fields?: Record<string, string[]>;
}

export interface FastAPIValidationError {
  loc: (string | number)[];
  msg: string;
  type: string;
}

export type FastAPIErrorPayload = { detail: string } | { detail: FastAPIValidationError[] };

export interface AuthTokens {
  access_token: string;
  refresh_token: string;
}
