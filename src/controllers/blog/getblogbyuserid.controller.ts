import type { Request, Response } from "express";
import blogService from "../../services/blog.service";

const getBlogByUserIdController = async (req: Request, res: Response) => {
  const blogs = await blogService.getByUserId(req.params["userId"]);
  if (!blogs) {
    res.status(404).json({ message: "Blog not found" });
    return;
  }

  res.status(200).json({ message: "Get blog by user id", blogs });
};

export default getBlogByUserIdController;
