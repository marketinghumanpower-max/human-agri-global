/** Standard paginated API response wrapper */
export interface PaginatedResponse<T> {
  data: T[]
  meta: {
    page: number
    pageSize: number
    total: number
    totalPages: number
  }
}

/** Standard single-item API response */
export interface ApiResponse<T> {
  data: T
  message?: string
}

/** Common base fields for every entity */
export interface BaseEntity {
  id: string
  createdAt: string // ISO 8601 string
  updatedAt: string // ISO 8601 string
}
