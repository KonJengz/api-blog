import type { NextFunction, Request, Response } from "express";
import { Prisma } from "../../db//generated/prisma/client";

// Map of common Prisma error codes to user-friendly messages
const prismaErrorMessages: Record<string, { status: number; message: string }> =
  {
    P2002: { status: 409, message: "A record with this value already exists" },
    P2003: { status: 400, message: "Foreign key constraint failed" },
    P2014: {
      status: 400,
      message: "The change would violate a required relation",
    },
    P2021: { status: 500, message: "Table does not exist in the database" },
    P2022: { status: 500, message: "Column does not exist in the database" },
    P2025: { status: 404, message: "Record not found" },
  };

const prismaErrorMiddleware = (
  err: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction,
) => {
  console.error(err);

  // Handle PrismaClientKnownRequestError (database errors with codes)
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    const errorInfo = prismaErrorMessages[err.code];

    if (errorInfo) {
      res.status(errorInfo.status).json({
        message: errorInfo.message,
        code: err.code,
      });
      return;
    }

    res.status(400).json({
      message: "Database operation failed",
      code: err.code,
    });
    return;
  }

  // Handle PrismaClientValidationError (invalid data sent to Prisma)
  if (err instanceof Prisma.PrismaClientValidationError) {
    res.status(400).json({
      message: "Invalid data provided",
      details: err.message,
    });
    return;
  }

  // Handle PrismaClientInitializationError (connection issues)
  if (err instanceof Prisma.PrismaClientInitializationError) {
    res.status(503).json({
      message: "Database connection failed",
    });
    return;
  }

  _next(err);
};

export default prismaErrorMiddleware;
