export interface PagedResponse<T> {
  totalCount: number;
  data: T[];
}
