import api from "./apiClient";
import type {
  ApiResponse,
  Company,
  AdminLoginInput,
  AdminLoginResponse,
  CompaniesResponse,
  CompaniesQuery,
} from "../types";

export const adminApi = {
  // Admin login
  login: async (data: AdminLoginInput): Promise<AdminLoginResponse> => {
    const response = await api.post<ApiResponse<AdminLoginResponse>>(
      "/admin/login",
      data,
    );
    return response.data.data;
  },

  // Get all companies (admin)
  getAllCompanies: async (
    query: CompaniesQuery = {},
  ): Promise<CompaniesResponse> => {
    const params = new URLSearchParams();
    if (query.search) params.append("search", query.search);
    if (query.status) params.append("status", query.status);
    if (query.page) params.append("page", query.page.toString());
    if (query.limit) params.append("limit", query.limit.toString());

    const response = await api.get<ApiResponse<CompaniesResponse>>(
      `/admin/companies?${params.toString()}`,
    );
    return response.data.data;
  },

  // Get company by ID (admin)
  getCompanyById: async (id: string): Promise<Company> => {
    const response = await api.get<ApiResponse<Company>>(
      `/admin/companies/${id}`,
    );
    return response.data.data;
  },
};
