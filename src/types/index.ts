// ─── AUTH TYPES ───────────────────────────────────
export type Role = 'SUPER_ADMIN' | 'FARMER' | 'CONSUMER'

export interface AuthResponse {
  token: string
  tokenType: string
  userId: number
  name: string
  email: string
  role: Role
  tenantId: number | null
  tenantName: string | null
}

export interface LoginRequest {
  email: string
  password: string
}

export interface RegisterRequest {
  name: string
  email: string
  password: string
  phoneNumber?: string
  district?: string
  state?: string
}

// ─── API WRAPPER ──────────────────────────────────
export interface ApiResponse<T> {
  success: boolean
  message: string
  data: T
}

// ─── TENANT ───────────────────────────────────────
export interface Tenant {
  id: number
  name: string
  email: string
  phoneNumber?: string
  district?: string
  state?: string
  isActive: boolean
  createdAt: string
}

// ─── USER ─────────────────────────────────────────
export interface User {
  id: number
  name: string
  email: string
  phoneNumber?: string
  role: Role
  tenantId?: number
  tenantName?: string
  isActive: boolean
  createdAt: string
}

// ─── CROP TYPE (Master) ───────────────────────────
export interface CropType {
  id: number
  name: string
  category: string
  seasonType: string
  avgDurationDays: number
  iconEmoji: string
  description?: string
  isActive: boolean
}

// ─── FARM ─────────────────────────────────────────
export interface Farm {
  id: number
  name: string
  location?: string
  district?: string
  state?: string
  totalAreaAcres?: number
  description?: string
  latitude?: number
  longitude?: number
  isActive: boolean
  tenantId: number
  createdAt: string
}

// ─── FIELD ────────────────────────────────────────
export interface Field {
  id: number
  name: string
  areaAcres?: number
  soilType?: string
  description?: string
  farmId: number
  tenantId: number
  isActive: boolean
}

// ─── CROP ─────────────────────────────────────────
export interface Crop {
  id: number
  name: string
  plantedDate?: string
  expectedHarvestDate?: string
  areaAcres?: number
  growthStage?: string
  healthScore?: number
  isActive: boolean
  cropType: CropType
  fieldId: number
  tenantId: number
  createdAt: string
}

// ─── AUTH STORE ───────────────────────────────────
export interface AuthState {
  user: AuthResponse | null
  token: string | null
  isAuthenticated: boolean
  login: (data: AuthResponse) => void
  logout: () => void
}
