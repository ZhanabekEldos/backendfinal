import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";

import { authRouter } from "./routes/auth.routes.js";
import { usersRouter } from "./routes/users.routes.js";
import { postsRouter } from "./routes/posts.routes.js";
import { notFound } from "./middleware/notfound.middleware.js";
import { errorHandler } from "./middleware/error.middleware.js";

export function createApp() {
  const app = express();

  app.use(helmet());
  app.use(cors());
  app.use(express.json({ limit: "1mb" }));
  app.use(morgan("dev"));

  app.get("/", (req, res) => res.json({ ok: true, name: "Personal Blog API" }));

  app.use("/auth", authRouter);
  app.use("/users", usersRouter);
  app.use("/posts", postsRouter);

  app.use(notFound);
  app.use(errorHandler);

  return app;
}
