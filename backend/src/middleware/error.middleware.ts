import {Request, Response, NextFunction} from "express";
import {AppError} from "../types";
import {config} from "../config";

// Async handler wrapper to catch errors in async functions
export const asyncHandler = (
  fn: (req: Request, res: Response, next: NextFunction) => Promise<any>,
) => {
  return (req: Request, res: Response, next: NextFunction) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// 404 Not Found Handler
export const notFoundHandler = (
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  res.status(404).json({
    success: false,
    error: "Not Found",
    message: `Route ${req.method} ${req.path} not found`,
    path: req.path,
    timestamp: new Date().toISOString(),
  });
};

// Global Error Handler
export const errorHandler = (
  err: Error | AppError,
  req: Request,
  res: Response,
  _next: NextFunction,
) => {
  let statusCode = 500;
  let message = "Internal Server Error";
  let error = err.name;

  // Handle custom AppError instances
  if (err instanceof AppError) {
    statusCode = err.statusCode;
    message = err.message;
  } else if (err.name === "ValidationError") {
    statusCode = 400;
    message = err.message;
  } else if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid ID format";
  } else if (err.name === "JsonWebTokenError") {
    statusCode = 401;
    message = "Invalid token";
  } else if (err.name === "TokenExpiredError") {
    statusCode = 401;
    message = "Token expired";
  } else if (err.message) {
    message = err.message;
  }

  // Log error in development mode
  if (config.nodeEnv === "development") {
    console.error("❌ Error:", {
      name: err.name,
      message: err.message,
      stack: err.stack,
      statusCode,
      path: req.path,
      method: req.method,
    });
  } else {
    // Log only essential info in production
    console.error(`❌ ${err.name}: ${err.message}`);
  }

  // Send error response
  res.status(statusCode).json({
    success: false,
    error,
    message,
    ...(config.nodeEnv === "development" && {
      stack: err.stack,
      path: req.path,
      method: req.method,
    }),
    timestamp: new Date().toISOString(),
  });
};
