import {Request, Response, NextFunction} from "express";
import {ApiResponse} from "../types";

// Extend Express Response type to include custom methods
declare global {
  namespace Express {
    interface Response {
      success<T>(data: T, message?: string, statusCode?: number): this;
      error(message: string, statusCode?: number, error?: string): this;
      created<T>(data: T, message?: string): this;
      noContent(): this;
      badRequest(message?: string): this;
      unauthorized(message?: string): this;
      forbidden(message?: string): this;
      notFound(message?: string): this;
    }
  }
}

/**
 * Response Handler Middleware
 * Adds custom response methods to the Express Response object
 */
export const responseHandler = (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  /**
   * Send a success response
   */
  res.success = function <T>(
    data: T,
    message: string = "Success",
    statusCode: number = 200,
  ) {
    const response: ApiResponse<T> = {
      success: true,
      message,
      data,
      timestamp: new Date().toISOString(),
    };
    return this.status(statusCode).json(response);
  };

  /**
   * Send an error response
   */
  res.error = function (
    message: string,
    statusCode: number = 500,
    error: string = "Error",
  ) {
    const response: ApiResponse = {
      success: false,
      error,
      message,
      timestamp: new Date().toISOString(),
    };
    return this.status(statusCode).json(response);
  };

  /**
   * Send a created response (201)
   */
  res.created = function <T>(
    data: T,
    message: string = "Created successfully",
  ) {
    return this.success(data, message, 201);
  };

  /**
   * Send a no content response (204)
   */
  res.noContent = function () {
    return this.status(204).send();
  };

  /**
   * Send a bad request error (400)
   */
  res.badRequest = function (message: string = "Bad Request") {
    return this.error(message, 400, "Bad Request");
  };

  /**
   * Send an unauthorized error (401)
   */
  res.unauthorized = function (message: string = "Unauthorized") {
    return this.error(message, 401, "Unauthorized");
  };

  /**
   * Send a forbidden error (403)
   */
  res.forbidden = function (message: string = "Forbidden") {
    return this.error(message, 403, "Forbidden");
  };

  /**
   * Send a not found error (404)
   */
  res.notFound = function (message: string = "Not Found") {
    return this.error(message, 404, "Not Found");
  };

  next();
};
