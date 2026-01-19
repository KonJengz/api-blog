import type { Request, Response } from "express";
import blogService from "../../services/blog.service";

const getBlogsController = async (_req: Request, res: Response) => {
  const blogs = await blogService.getAll();
  res.status(200).json({ message: "Get blogs", blogs });
};

export default getBlogsController;
