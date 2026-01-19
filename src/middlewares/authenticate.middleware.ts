import type { NextFunction, Request, Response } from "express";
import { verifyEncryptedToken } from "../utils/token.util";

// Extend Express Request type
declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

const authenticateMiddleware = async (
  req: Request,
  _res: Response,
  next: NextFunction,
) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) {
    throw new Error("Unauthorized");
  }

  const decodedToken = await verifyEncryptedToken(token);

  // Check if token is valid
  if (!decodedToken) {
    throw new Error("Invalid token");
  }

  req.userId = decodedToken["id"] as string;
  next();
};

export default authenticateMiddleware;
