import type { Request, Response } from "express";
import blogService from "../../services/blog.service";

const updateController = async (req: Request, res: Response) => {
  const blog = await blogService.getById(req.params["id"]);
  if (!blog) {
    res.status(404).json({ message: "Blog not found" });
    return;
  }
  if (blog.userId !== req.userId) {
    res.status(403).json({ message: "Forbidden" });
    return;
  }
  const updateBlog = await blogService.update(req.params["id"], req.body);
  res.status(200).json({ message: "Update blog", blog: updateBlog });
};

export default updateController;
