import type { Request, Response } from "express";
import blogService from "../../services/blog.service";

const createController = async (req: Request, res: Response) => {
  const blog = await blogService.create(req.body, req.userId!);
  res.status(200).json({ message: "Create blog", blog });
};

export default createController;
