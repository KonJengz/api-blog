import type { Request, Response } from "express";
import blogService from "../../services/blog.service";

const deleteController = async (req: Request, res: Response) => {
  const blog = await blogService.getById(req.params["id"]);
  if (!blog) {
    res.status(404).json({ message: "Blog not found" });
    return;
  }
  if (blog.userId !== req.userId) {
    res.status(403).json({ message: "Forbidden" });
    return;
  }
  const deleteBlog = await blogService.delete(req.params["id"]);
  res.status(200).json({ message: "Delete blog", blog: deleteBlog });
};

export default deleteController;
