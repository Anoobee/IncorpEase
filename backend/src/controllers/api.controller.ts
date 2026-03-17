import {Request, Response} from "express";
import {asyncHandler} from "../middleware/error.middleware";

export const getRoot = asyncHandler(async (_req: Request, res: Response) => {
  return res.success({name: "Company Incorporation API", version: "1.0.0"});
});

export const getHealth = asyncHandler(async (_req: Request, res: Response) => {
  return res.success({status: "healthy", uptime: process.uptime()});
});
