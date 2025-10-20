export interface Person {
  id: string
  name: string
  language: string
  bio: string
  version: number
  createdAt?: string
  state?: string
}

export interface TableColumn {
  id: keyof Person
  label: string
  width?: number
  editable?: boolean
  type?: 'text' | 'number' | 'select'
}

export interface DataResponse {
  data: Person[]
  totalCount: number
  hasMore: boolean
}

export interface PaginationInfo {
  page: number
  limit: number
  totalCount: number
  hasMore: boolean
}

export interface EditableCell {
  rowId: string
  column: keyof Person
  value: string | number
}