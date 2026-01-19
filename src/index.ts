import express from "express";
import cors from "cors";
import helmet from "helmet";
import mainRouter from "./routes/main.route";
import zodErrorMiddleware from "./middlewares/errors/zod.error.middleware";
import defaultErrorMiddleware from "./middlewares/errors/default.error.middleware";
import prismaErrorMiddleware from "./middlewares/errors/prisma.error.middleware";
import joseErrorMiddleware from "./middlewares/errors/jose.error.middleware";

const app = express();

app.use(cors());
app.use(helmet());
app.use(express.json());

app.use(mainRouter);

// Error handlers - order: specific → general
// 1. Validation errors (Zod)
app.use(zodErrorMiddleware);
// 2. Authentication errors (Jose/JWT)
app.use(joseErrorMiddleware);
// 3. Database errors (Prisma)
app.use(prismaErrorMiddleware);
// 4. Default catch-all (must be last)
app.use(defaultErrorMiddleware);

const port = process.env["PORT"];

app.listen(port, () => {
  console.log(`Server started on port ${port}`);
});
