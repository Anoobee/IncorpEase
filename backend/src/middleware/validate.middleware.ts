import {Request, Response, NextFunction} from "express";
import {ZodSchema, ZodError} from "zod";
import {ValidationError} from "../types";

type ValidateTarget = "body" | "params" | "query";

export const validate = (
  schema: ZodSchema,
  target: ValidateTarget = "body",
) => {
  return (req: Request, _res: Response, next: NextFunction) => {
    try {
      const parsed = schema.parse(req[target]);
      if (target !== "query") {
        req[target] = parsed;
      }
      next();
    } catch (error) {
      if (error instanceof ZodError) {
        next(new ValidationError(error.errors[0].message));
      } else {
        next(error);
      }
    }
  };
};
