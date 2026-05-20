// ─── Enums ────────────────────────────────────────────────────────────────────

export enum LeadStatus {
  New = 'New',
  Contacted = 'Contacted',
  Qualified = 'Qualified',
  Lost = 'Lost',
}

export enum LeadSource {
  Website = 'Website',
  Instagram = 'Instagram',
  Referral = 'Referral',
}

export enum UserRole {
  Admin = 'admin',
  Sales = 'sales',
}

// ─── User ─────────────────────────────────────────────────────────────────────

export interface IUser {
  _id: string
  name: string
  email: string
  role: UserRole
  createdAt: string
  updatedAt: string
}

// ─── Lead ─────────────────────────────────────────────────────────────────────

export interface ILead {
  _id: string
  name: string
  email: string
  status: LeadStatus
  source: LeadSource
  createdBy: IUser | string
  createdAt: string
  updatedAt: string
}

// ─── API Response Wrappers ────────────────────────────────────────────────────

export interface ApiSuccessResponse<T> {
  success: true
  data: T
}

export interface ApiErrorResponse {
  success: false
  message: string
  errors?: ValidationError[]
}

export type ApiResponse<T> = ApiSuccessResponse<T> | ApiErrorResponse

export interface ValidationError {
  field: string
  message: string
}

// ─── Pagination ───────────────────────────────────────────────────────────────

export interface PaginationMeta {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface LeadsListData {
  leads: ILead[]
  pagination: PaginationMeta
}

// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface AuthResponse {
  token: string
  user: IUser
}

export interface LoginCredentials {
  email: string
  password: string
}

export interface RegisterData {
  name: string
  email: string
  password: string
}

// ─── Lead Filters / Params ────────────────────────────────────────────────────

export interface LeadFiltersParams {
  status?: string
  source?: string
  search?: string
  sort?: 'latest' | 'oldest'
  page?: number
  limit?: number
}

export interface LeadFormData {
  name: string
  email: string
  status: LeadStatus
  source: LeadSource
}

// ─── Dashboard Stats ──────────────────────────────────────────────────────────

export interface LeadStats {
  total: number
  byStatus: Record<string, number>
  bySource: Record<string, number>
}
