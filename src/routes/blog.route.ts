import { Router } from "express";
import createController from "../controllers/blog/create.controller";
import authenticateMiddleware from "../middlewares/authenticate.middleware";
import validateMiddleware from "../middlewares/validate.middleware";
import {
  createSchema,
  getBlogByUserIdSchema,
  getBlogSchema,
  updateSchema,
} from "../schema/blog.schema";
import getBlogsController from "../controllers/blog/getblogs.controller";
import getBlogController from "../controllers/blog/getblog.controller";
import updateController from "../controllers/blog/update.controller";
import getBlogByUserIdController from "../controllers/blog/getblogbyuserid.controller";

const blogRouter = Router();

blogRouter.get("/", getBlogsController);
blogRouter.get(
  "/:id",
  validateMiddleware({ params: getBlogSchema }),
  getBlogController,
);

blogRouter.get(
  "/user/:userId",
  validateMiddleware({ params: getBlogByUserIdSchema }),
  getBlogByUserIdController,
);

blogRouter.post(
  "/",
  validateMiddleware({ body: createSchema }),
  authenticateMiddleware,
  createController,
);

blogRouter.put(
  "/:id",
  validateMiddleware({ params: getBlogSchema, body: updateSchema }),
  authenticateMiddleware,
  updateController,
);

export default blogRouter;
