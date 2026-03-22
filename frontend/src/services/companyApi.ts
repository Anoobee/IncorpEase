import api from "./apiClient";
import type {
  ApiResponse,
  Company,
  CreateCompanyInput,
  UpdateCompanyInput,
  CreateShareholdersInput,
  Shareholder,
} from "../types";

export const companyApi = {
  // Create new company (Step 1)
  create: async (data: CreateCompanyInput): Promise<Company> => {
    const response = await api.post<ApiResponse<Company>>("/companies", data);
    return response.data.data;
  },

  // Get company by ID
  getById: async (id: string): Promise<Company> => {
    const response = await api.get<ApiResponse<Company>>(`/companies/${id}`);
    return response.data.data;
  },

  // Update company
  update: async (id: string, data: UpdateCompanyInput): Promise<Company> => {
    const response = await api.put<ApiResponse<Company>>(
      `/companies/${id}`,
      data,
    );
    return response.data.data;
  },

  // Add shareholders (Step 2)
  addShareholders: async (
    id: string,
    data: CreateShareholdersInput,
  ): Promise<Shareholder[]> => {
    const response = await api.post<ApiResponse<Shareholder[]>>(
      `/companies/${id}/shareholders`,
      data,
    );
    return response.data.data;
  },

  // Complete company registration
  complete: async (id: string): Promise<Company> => {
    const response = await api.put<ApiResponse<Company>>(
      `/companies/${id}/complete`,
    );
    return response.data.data;
  },
};
