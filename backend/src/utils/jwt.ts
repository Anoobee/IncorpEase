import jwt from "jsonwebtoken";
import {config} from "../config";
import {UnauthorizedError} from "../types";

export interface JwtPayload {
  email: string;
  role: string;
}

/**
 * Sign a JWT token with the given payload
 */
export function signToken(payload: JwtPayload): string {
  return jwt.sign(payload, config.jwt.secret, {
    expiresIn: config.jwt.expiresIn,
  } as jwt.SignOptions);
}

/**
 * Verify a JWT token and return the decoded payload
 */
export function verifyToken(token: string): JwtPayload {
  try {
    const decoded = jwt.verify(token, config.jwt.secret) as JwtPayload;
    return decoded;
  } catch {
    throw new UnauthorizedError("Invalid or expired token");
  }
}
