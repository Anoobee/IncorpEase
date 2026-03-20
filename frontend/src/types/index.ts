// Company types
export type CompanyStatus = "DRAFT" | "COMPLETED";

export interface Company {
  id: string;
  name: string;
  numberOfShareholders: number;
  totalCapital: string;
  status: CompanyStatus;
  createdAt: string;
  updatedAt: string;
  shareholders?: Shareholder[];
}

export interface Shareholder {
  id: string;
  companyId: string;
  firstName: string;
  lastName: string;
  nationality: string;
  createdAt: string;
  updatedAt: string;
}

// Input types
export interface CreateCompanyInput {
  name: string;
  numberOfShareholders: number;
  totalCapital: number;
}

export interface UpdateCompanyInput {
  name?: string;
  numberOfShareholders?: number;
  totalCapital?: number;
}

export interface ShareholderInput {
  firstName: string;
  lastName: string;
  nationality: string;
}

export interface CreateShareholdersInput {
  shareholders: ShareholderInput[];
}

export interface AdminLoginInput {
  email: string;
  password: string;
}

// API Response types
export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface AdminLoginResponse {
  token: string;
  email: string;
}

export interface CompaniesQuery {
  search?: string;
  status?: "ALL" | "DRAFT" | "COMPLETED";
  page?: number;
  limit?: number;
}

export interface CompaniesResponse {
  companies: Company[];
  total: number;
  completedCount: number;
  draftCount: number;
  page: number;
  limit: number;
  totalPages: number;
}
