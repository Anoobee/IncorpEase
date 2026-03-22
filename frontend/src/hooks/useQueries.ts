import {useQuery, useMutation, useQueryClient} from "@tanstack/react-query";
import {companyApi} from "../services/companyApi";
import {adminApi} from "../services/adminApi";
import type {
  CreateCompanyInput,
  UpdateCompanyInput,
  CreateShareholdersInput,
  CompaniesQuery,
} from "../types";

// Query keys
export const queryKeys = {
  company: (id: string) => ["company", id] as const,
  companies: (query: CompaniesQuery) => ["companies", query] as const,
  adminCompany: (id: string) => ["adminCompany", id] as const,
};

// Company queries (public)
export function useCompany(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.company(id!),
    queryFn: () => companyApi.getById(id!),
    enabled: !!id,
  });
}

// Company mutations
export function useCreateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: CreateCompanyInput) => companyApi.create(data),
    onSuccess: (data) => {
      queryClient.setQueryData(queryKeys.company(data.id), data);
    },
  });
}

export function useUpdateCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({id, data}: {id: string; data: UpdateCompanyInput}) =>
      companyApi.update(id, data),
    onSuccess: (_data, {id}) => {
      // Invalidate to refetch latest data including any shareholders
      queryClient.invalidateQueries({queryKey: queryKeys.company(id)});
    },
  });
}

export function useAddShareholders() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({id, data}: {id: string; data: CreateShareholdersInput}) =>
      companyApi.addShareholders(id, data),
    onSuccess: (_, {id}) => {
      queryClient.invalidateQueries({queryKey: queryKeys.company(id)});
    },
  });
}

export function useCompleteCompany() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => companyApi.complete(id),
    onSuccess: (_data, id) => {
      // Invalidate to refetch latest data
      queryClient.invalidateQueries({queryKey: queryKeys.company(id)});
    },
  });
}

// Admin queries
export function useCompanies(query: CompaniesQuery) {
  return useQuery({
    queryKey: queryKeys.companies(query),
    queryFn: () => adminApi.getAllCompanies(query),
  });
}

export function useAdminCompany(id: string | undefined) {
  return useQuery({
    queryKey: queryKeys.adminCompany(id!),
    queryFn: () => adminApi.getCompanyById(id!),
    enabled: !!id,
  });
}
