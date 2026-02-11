import { Router } from "express";
import { authRequired } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validate.middleware.js";
import { getProfile, updateProfile } from "../controllers/users.controller.js";
import { updateProfileSchema } from "./validators.js";

export const usersRouter = Router();

usersRouter.get("/profile", authRequired, getProfile);
usersRouter.put("/profile", authRequired, validate(updateProfileSchema), updateProfile);
