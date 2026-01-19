import type { NextFunction, Request, Response } from "express";

// Custom error classes for better error handling
export class HttpError extends Error {
  constructor(
    public statusCode: number,
    message: string,
    public code?: string,
  ) {
    super(message);
    this.name = "HttpError";
  }
}

export class UnauthorizedError extends HttpError {
  constructor(message = "Unauthorized") {
    super(401, message, "UNAUTHORIZED");
    this.name = "UnauthorizedError";
  }
}

export class ForbiddenError extends HttpError {
  constructor(message = "Forbidden") {
    super(403, message, "FORBIDDEN");
    this.name = "ForbiddenError";
  }
}

export class NotFoundError extends HttpError {
  constructor(message = "Not found") {
    super(404, message, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

export class BadRequestError extends HttpError {
  constructor(message = "Bad request") {
    super(400, message, "BAD_REQUEST");
    this.name = "BadRequestError";
  }
}

/**
 * Default Error Middleware (Catch-all)
 * This should be the LAST error middleware
 */
const defaultErrorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  // Log error for debugging (in production, use proper logging)
  console.error("[Error]", err);

  // Handle custom HttpError
  if (err instanceof HttpError) {
    res.status(err.statusCode).json({
      message: err.message,
      code: err.code,
    });
    return;
  }

  // Handle standard Error
  if (err instanceof Error) {
    // Check for common error messages and map to status codes
    const message = err.message.toLowerCase();

    if (message.includes("unauthorized") || message.includes("invalid token")) {
      res.status(401).json({
        message: err.message,
        code: "UNAUTHORIZED",
      });
      return;
    }

    if (message.includes("forbidden")) {
      res.status(403).json({
        message: err.message,
        code: "FORBIDDEN",
      });
      return;
    }

    if (message.includes("not found")) {
      res.status(404).json({
        message: err.message,
        code: "NOT_FOUND",
      });
      return;
    }

    // Default to 500 for unhandled errors
    res.status(500).json({
      message:
        process.env["NODE_ENV"] === "production"
          ? "Internal server error"
          : err.message,
      code: "INTERNAL_SERVER_ERROR",
    });
    return;
  }

  // Unknown error type
  res.status(500).json({
    message: "Internal server error",
    code: "INTERNAL_SERVER_ERROR",
  });
};

export default defaultErrorMiddleware;
