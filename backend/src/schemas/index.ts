import {z} from "zod";

// Company validation schemas
export const createCompanySchema = z.object({
  name: z.string().min(1, "Company name is required").max(255),
  numberOfShareholders: z
    .number()
    .int()
    .min(1, "Must have at least 1 shareholder")
    .max(100, "Maximum 100 shareholders allowed"),
  totalCapital: z.number().positive("Total capital must be positive"),
});

export const updateCompanySchema = z.object({
  name: z.string().min(1).max(255).optional(),
  numberOfShareholders: z.number().int().min(1).max(100).optional(),
  totalCapital: z.number().positive().optional(),
});

// Shareholder validation schemas
export const shareholderSchema = z.object({
  firstName: z.string().min(1, "First name is required").max(100),
  lastName: z.string().min(1, "Last name is required").max(100),
  nationality: z.string().min(1, "Nationality is required").max(100),
});

export const createShareholdersSchema = z.object({
  shareholders: z
    .array(shareholderSchema)
    .min(1, "At least one shareholder is required"),
});

// Admin auth validation schemas
export const adminLoginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

// Params validation schemas
export const idParamSchema = z.object({
  id: z.string().uuid("Invalid ID format"),
});

// Query validation schemas
export const companiesQuerySchema = z.object({
  search: z.string().optional(),
  status: z.enum(["ALL", "DRAFT", "COMPLETED"]).optional().default("ALL"),
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(100).optional().default(10),
});

// Type exports
export type CreateCompanyInput = z.infer<typeof createCompanySchema>;
export type UpdateCompanyInput = z.infer<typeof updateCompanySchema>;
export type ShareholderInput = z.infer<typeof shareholderSchema>;
export type CreateShareholdersInput = z.infer<typeof createShareholdersSchema>;
export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
export type CompaniesQueryInput = z.infer<typeof companiesQuerySchema>;
