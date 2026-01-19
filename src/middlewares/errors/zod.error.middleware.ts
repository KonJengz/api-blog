import type { NextFunction, Request, Response } from "express";
import z, { ZodError } from "zod";

/**
 * Zod Validation Error Middleware
 * Handles ZodError for validation failures
 */
const zodErrorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  if (err instanceof ZodError) {
    const flattenedErrors = z.flattenError(err);

    res.status(400).json({
      message: "Validation error",
      code: "VALIDATION_ERROR",
      errors: {
        // Field-specific errors
        fieldErrors: flattenedErrors.fieldErrors,
        // Form-level errors (from .refine() on root object)
        formErrors: flattenedErrors.formErrors,
      },
    });
    return;
  }

  _next(err);
};

export default zodErrorMiddleware;
