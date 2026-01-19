import { Router } from "express";
import authRouter from "./auth.route";
import blogRouter from "./blog.route";

const mainRouter = Router();

mainRouter.get("/", (_req, res) => {
  res.status(200).json({ message: "Welcome to the Blog API" });
});

mainRouter.use("/auth", authRouter);
mainRouter.use("/blogs", blogRouter);

export default mainRouter;
