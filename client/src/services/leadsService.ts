import axiosInstance from './axiosInstance'
import type {
  ApiSuccessResponse,
  ILead,
  LeadsListData,
  LeadFormData,
  LeadFiltersParams,
  LeadStats,
} from '@/types'

export const leadsService = {
  getLeads: async (params: LeadFiltersParams): Promise<LeadsListData> => {
    const { data } = await axiosInstance.get<ApiSuccessResponse<LeadsListData>>('/leads', { params })
    return data.data
  },

  getLeadById: async (id: string): Promise<ILead> => {
    const { data } = await axiosInstance.get<ApiSuccessResponse<ILead>>(`/leads/${id}`)
    return data.data
  },

  createLead: async (leadData: LeadFormData): Promise<ILead> => {
    const { data } = await axiosInstance.post<ApiSuccessResponse<ILead>>('/leads', leadData)
    return data.data
  },

  updateLead: async (id: string, leadData: Partial<LeadFormData>): Promise<ILead> => {
    const { data } = await axiosInstance.put<ApiSuccessResponse<ILead>>(`/leads/${id}`, leadData)
    return data.data
  },

  deleteLead: async (id: string): Promise<void> => {
    await axiosInstance.delete(`/leads/${id}`)
  },

  getStats: async (): Promise<LeadStats> => {
    const { data } = await axiosInstance.get<ApiSuccessResponse<LeadStats>>('/leads/stats')
    return data.data
  },

  exportLeads: async (params: Omit<LeadFiltersParams, 'page' | 'limit'>): Promise<ILead[]> => {
    const { data } = await axiosInstance.get<ApiSuccessResponse<ILead[]>>('/leads/export', { params })
    return data.data
  },
}
