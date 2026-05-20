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

// ─── API Response Types ───────────────────────────────────────────────────────

export interface ApiSuccessResponse<T> {
  success: true
  data: T
}

export interface ApiErrorResponse {
  success: false
  message: string
  errors?: ValidationError[]
}

export interface ValidationError {
  field: string
  message: string
}

export interface PaginationMeta {
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface LeadsListData<T> {
  leads: T[]
  pagination: PaginationMeta
}

// ─── JWT Payload ──────────────────────────────────────────────────────────────

export interface JwtPayload {
  userId: string
  role: UserRole
  iat?: number
  exp?: number
}

// ─── Express Request Augmentation ─────────────────────────────────────────────

export interface AuthUser {
  _id: string
  role: UserRole
  name: string
  email: string
}
