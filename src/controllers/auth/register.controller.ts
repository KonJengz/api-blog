import type { Request, Response } from "express";
import authService from "../../services/auth.service";

const registerController = async (req: Request, res: Response) => {
  await authService.register(req.body);
  res.status(201).json({ message: "Register success" });
};

export default registerController;
