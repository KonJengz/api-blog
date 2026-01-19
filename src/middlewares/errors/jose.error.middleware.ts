import type { NextFunction, Request, Response } from "express";
import * as jose from "jose";

/**
 * Jose JWT Error Middleware
 * Handles all jose library errors (JWE/JWS)
 */
const joseErrorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  // JWTExpired - Token has expired
  if (err instanceof jose.errors.JWTExpired) {
    res.status(401).json({
      message: "Token has expired",
      code: "TOKEN_EXPIRED",
    });
    return;
  }

  // JWTClaimValidationFailed - Claims validation failed (iss, aud, etc.)
  if (err instanceof jose.errors.JWTClaimValidationFailed) {
    res.status(401).json({
      message: "Invalid token claims",
      code: "INVALID_CLAIMS",
    });
    return;
  }

  // JWSSignatureVerificationFailed - Signature verification failed
  if (err instanceof jose.errors.JWSSignatureVerificationFailed) {
    res.status(401).json({
      message: "Invalid token signature",
      code: "INVALID_SIGNATURE",
    });
    return;
  }

  // JWEDecryptionFailed - Decryption failed (for JWE)
  if (err instanceof jose.errors.JWEDecryptionFailed) {
    res.status(401).json({
      message: "Token decryption failed",
      code: "DECRYPTION_FAILED",
    });
    return;
  }

  // JWEInvalid - Malformed JWE
  if (err instanceof jose.errors.JWEInvalid) {
    res.status(401).json({
      message: "Malformed encrypted token",
      code: "INVALID_JWE",
    });
    return;
  }

  // JWSInvalid - Malformed JWS
  if (err instanceof jose.errors.JWSInvalid) {
    res.status(401).json({
      message: "Malformed signed token",
      code: "INVALID_JWS",
    });
    return;
  }

  // JWTInvalid - General JWT format error
  if (err instanceof jose.errors.JWTInvalid) {
    res.status(401).json({
      message: "Invalid token format",
      code: "INVALID_TOKEN",
    });
    return;
  }

  // JOSEError - Base class for all jose errors
  if (err instanceof jose.errors.JOSEError) {
    res.status(401).json({
      message: "Authentication failed",
      code: "AUTH_ERROR",
    });
    return;
  }

  _next(err);
};

export default joseErrorMiddleware;
