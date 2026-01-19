import type { Request, Response } from "express";
import blogService from "../../services/blog.service";

const getBlogController = async (req: Request, res: Response) => {
  const blog = await blogService.getById(req.params["id"]);
  if (!blog) {
    res.status(404).json({ message: "Blog not found" });
    return;
  }

  res.status(200).json({ message: "Get blog", blog });
};

export default getBlogController;
