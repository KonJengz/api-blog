import type { Request, Response } from "express";
import authService from "../../services/auth.service";

const meController = async (req: Request, res: Response) => {
  const user = await authService.me(req.userId!);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  res.status(200).json({ message: "Me", user });
};

export default meController;
