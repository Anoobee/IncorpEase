import {Request, Response} from "express";
import {adminService} from "../services/admin.service";
import {asyncHandler} from "../middleware/error.middleware";
import {companiesQuerySchema} from "../schemas";

// POST /api/admin/login - Admin login
export const login = asyncHandler(async (req: Request, res: Response) => {
  const result = await adminService.login(req.body);
  res.success(result, "Login successful");
});

// GET /api/admin/companies - Get all companies
export const getAllCompanies = asyncHandler(
  async (req: Request, res: Response) => {
    const query = companiesQuerySchema.parse(req.query);
    const result = await adminService.getAllCompanies(query);
    res.success(result);
  },
);

// GET /api/admin/companies/:id - Get company by ID
export const getCompany = asyncHandler(async (req: Request, res: Response) => {
  const {id} = req.params;
  const company = await adminService.getCompanyById(id as string);

  if (!company) {
    return res.notFound("Company not found");
  }

  return res.success(company);
});
