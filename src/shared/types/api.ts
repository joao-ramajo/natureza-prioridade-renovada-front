export interface PaginatedResponse<T> {
  current_page: number
  data: T[]
}
