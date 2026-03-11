import { Company, Shareholder } from "@prisma/client";
import {prisma} from "../utils/db";
import {
  CreateCompanyInput,
  CreateShareholdersInput,
  UpdateCompanyInput,
} from "../schemas";
import {NotFoundError, ValidationError} from "../types";

export class CompanyService {
  // Create a new company (Step 1)
  async createCompany(data: CreateCompanyInput): Promise<Company> {
    const company = await prisma.company.create({
      data: {
        name: data.name,
        numberOfShareholders: data.numberOfShareholders,
        totalCapital: data.totalCapital,
        status: "DRAFT",
      },
    });

    return company;
  }

  // Get company by ID with shareholders
  async getCompanyById(
    id: string,
  ): Promise<(Company & {shareholders: Shareholder[]}) | null> {
    const company = await prisma.company.findUnique({
      where: {id},
      include: {
        shareholders: {
          orderBy: {createdAt: "asc"},
        },
      },
    });

    if (!company) {
      throw new NotFoundError("Company not found");
    }

    return company;
  }

  // Update company information
  async updateCompany(id: string, data: UpdateCompanyInput): Promise<Company> {
    const company = await prisma.company.findUnique({where: {id}});

    if (!company) {
      throw new NotFoundError("Company not found");
    }

    const updated = await prisma.company.update({
      where: {id},
      data,
    });

    return updated;
  }

  // Add shareholders to a company (Step 2)
  async addShareholders(
    companyId: string,
    data: CreateShareholdersInput,
  ): Promise<Shareholder[]> {
    const company = await prisma.company.findUnique({
      where: {id: companyId},
      include: {shareholders: true},
    });

    if (!company) {
      throw new NotFoundError("Company not found");
    }

    // Validate number of shareholders matches
    if (data.shareholders.length !== company.numberOfShareholders) {
      throw new ValidationError(
        `Expected ${company.numberOfShareholders} shareholders, but received ${data.shareholders.length}`,
      );
    }

    // Delete existing shareholders if any (to allow re-submission)
    if (company.shareholders.length > 0) {
      await prisma.shareholder.deleteMany({
        where: {companyId},
      });
    }

    // Create shareholders
    await prisma.shareholder.createMany({
      data: data.shareholders.map((s) => ({
        ...s,
        companyId,
      })),
    });

    // Fetch and return the created shareholders
    const createdShareholders = await prisma.shareholder.findMany({
      where: {companyId},
      orderBy: {createdAt: "asc"},
    });

    return createdShareholders;
  }

  // Mark company as completed
  async completeCompany(id: string): Promise<Company> {
    const company = await prisma.company.findUnique({
      where: {id},
      include: {shareholders: true},
    });

    if (!company) {
      throw new NotFoundError("Company not found");
    }

    // Validate that shareholders have been added
    if (company.shareholders.length !== company.numberOfShareholders) {
      throw new ValidationError(
        `Company requires ${company.numberOfShareholders} shareholders, but only ${company.shareholders.length} found`,
      );
    }

    const updated = await prisma.company.update({
      where: {id},
      data: {status: "COMPLETED"},
    });

    return updated;
  }
}

export const companyService = new CompanyService();
