import type { Request, Response } from "express";
import authService from "../../services/auth.service";
import { generateEncryptedToken } from "../../utils/token.util";

const loginController = async (req: Request, res: Response) => {
  const user = await authService.login(req.body);

  console.log("user", user);

  const accessToken = await generateEncryptedToken({ id: user.id });

  res.status(200).json({ message: "Login success", accessToken });
};

export default loginController;
