import {Request, Response} from "express";
import {companyService} from "../services/company.service";
import {asyncHandler} from "../middleware/error.middleware";

// POST /api/companies - Create new company (Step 1)
export const createCompany = asyncHandler(
  async (req: Request, res: Response) => {
    const company = await companyService.createCompany(req.body);
    res.created(company, "Company created successfully");
  },
);

// GET /api/companies/:id - Get company with shareholders
export const getCompany = asyncHandler(async (req: Request, res: Response) => {
  const {id} = req.params;
  const company = await companyService.getCompanyById(id as string);

  return res.success(company);
});

// PUT /api/companies/:id - Update company information
export const updateCompany = asyncHandler(
  async (req: Request, res: Response) => {
    const {id} = req.params;
    const company = await companyService.updateCompany(id as string, req.body);
    return res.success(company, "Company updated successfully");
  },
);

// POST /api/companies/:id/shareholders - Add shareholders (Step 2)
export const addShareholders = asyncHandler(
  async (req: Request, res: Response) => {
    const {id} = req.params;
    const shareholders = await companyService.addShareholders(
      id as string,
      req.body,
    );
    return res.created(shareholders, "Shareholders added successfully");
  },
);

// PUT /api/companies/:id/complete - Mark company as completed
export const completeCompany = asyncHandler(
  async (req: Request, res: Response) => {
    const {id} = req.params;
    const company = await companyService.completeCompany(id as string);
    return res.success(company, "Company marked as completed");
  },
);
