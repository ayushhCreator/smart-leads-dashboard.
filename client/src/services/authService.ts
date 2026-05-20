import axiosInstance from './axiosInstance'
import type {
  ApiSuccessResponse,
  AuthResponse,
  LoginCredentials,
  RegisterData,
} from '@/types'

export const authService = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const { data } = await axiosInstance.post<ApiSuccessResponse<AuthResponse>>(
      '/auth/login',
      credentials,
    )
    return data.data
  },

  register: async (userData: RegisterData): Promise<AuthResponse> => {
    const { data } = await axiosInstance.post<ApiSuccessResponse<AuthResponse>>(
      '/auth/register',
      userData,
    )
    return data.data
  },
}
