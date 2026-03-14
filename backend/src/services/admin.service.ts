import { Company, Shareholder } from "@prisma/client";
import {prisma} from "../utils/db";
import {signToken, verifyToken as jwtVerifyToken} from "../utils/jwt";
import {config} from "../config";
import {UnauthorizedError} from "../types";
import { AdminLoginInput, CompaniesQueryInput } from "../schemas";

export interface PaginatedCompanies {
  companies: (Company & { shareholders: Shareholder[] })[];
  total: number;
  completedCount: number;
  draftCount: number;
  page: number;
  limit: number;
  totalPages: number;
}

export class AdminService {
  // Admin login
  async login(data: AdminLoginInput): Promise<{token: string; email: string}> {
    // Compare with environment variables
    if (data.email !== config.admin.email) {
      throw new UnauthorizedError("Invalid credentials");
    }

    // For simplicity, we're comparing plain text passwords
    if (data.password !== config.admin.password) {
      throw new UnauthorizedError("Invalid credentials");
    }

    // Generate JWT token
    const token = signToken({email: data.email, role: "admin"});

    return {
      token,
      email: data.email,
    };
  }

  // Verify JWT token
  verifyToken(token: string): {email: string; role: string} {
    return jwtVerifyToken(token);
  }

  // Get all companies with shareholders (with search and pagination)
  async getAllCompanies(
    query: CompaniesQueryInput,
  ): Promise<PaginatedCompanies> {
    const { search, status, page, limit } = query;
    const skip = (page - 1) * limit;

    // Build where clause
    const where: {
      name?: { contains: string; mode: "insensitive" };
      status?: "DRAFT" | "COMPLETED";
    } = {};

    if (search) {
      where.name = { contains: search, mode: "insensitive" };
    }

    if (status && status !== "ALL") {
      where.status = status;
    }

    // Get total count
    const total = await prisma.company.count({ where });

    // Get status counts (without search/status filters)
    const completedCount = await prisma.company.count({
      where: { status: "COMPLETED" },
    });
    const draftCount = await prisma.company.count({
      where: { status: "DRAFT" },
    });

  // Get paginated companies
    const companies = await prisma.company.findMany({
      where,
      include: {
        shareholders: {
          orderBy: {createdAt: "asc"},
        },
      },
      orderBy: {createdAt: "desc"},
      skip,
      take: limit,
    });

    return {
      companies,
      total,
      completedCount,
      draftCount,
      page,
      limit,
      totalPages: Math.ceil(total / limit),
    };
  }

  // Get company by ID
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

    return company;
  }
}

export const adminService = new AdminService();
