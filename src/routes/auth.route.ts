import { Router } from "express";
import validateMiddleware from "../middlewares/validate.middleware";
import { loginSchema, registerSchema } from "../schema/auth.schema";
import registerController from "../controllers/auth/register.controller";
import loginController from "../controllers/auth/login.controller";
import meController from "../controllers/auth/me.controller";
import authenticateMiddleware from "../middlewares/authenticate.middleware";

const authRouter = Router();

authRouter.post(
  "/register",
  validateMiddleware({ body: registerSchema }),
  registerController,
);

authRouter.post(
  "/login",
  validateMiddleware({ body: loginSchema }),
  loginController,
);

authRouter.get("/me", authenticateMiddleware, meController);

export default authRouter;
