import { Router } from "express";
import { authRequired } from "../middleware/auth.middleware.js";
import { permit } from "../middleware/rbac.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import {
  listPublished, getPublishedById,
  createPost, listMyPosts, getMyPostById, updateMyPost, deleteMyPost,
  adminDeleteAnyPost
} from "../controllers/posts.controller.js";
import {
  publicPostsQuerySchema, idParamSchema, createPostSchema, updatePostSchema
} from "./validators.js";

export const postsRouter = Router();

// PUBLIC (читатели)
postsRouter.get("/public", validate(publicPostsQuerySchema), listPublished);
postsRouter.get("/public/:id", validate(idParamSchema), getPublishedById);

// PRIVATE (автор)
postsRouter.post("/", authRequired, validate(createPostSchema), createPost);
postsRouter.get("/", authRequired, listMyPosts);
postsRouter.get("/:id", authRequired, validate(idParamSchema), getMyPostById);
postsRouter.put("/:id", authRequired, validate(updatePostSchema), updateMyPost);
postsRouter.delete("/:id", authRequired, validate(idParamSchema), deleteMyPost);

// RBAC (admin)
postsRouter.delete("/admin/:id", authRequired, permit("admin"), validate(idParamSchema), adminDeleteAnyPost);
