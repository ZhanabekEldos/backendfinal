import { verifyToken } from "../utils/jwt.js";
import { ApiError } from "../utils/apiError.js";

export function authRequired(req, res, next) {
  const header = req.headers.authorization || "";
  const [type, token] = header.split(" ");

  if (type !== "Bearer" || !token) return next(new ApiError(401, "Unauthorized: missing token"));

  try {
    const decoded = verifyToken(token);
    req.user = decoded; // { id, role }
    next();
  } catch {
    next(new ApiError(401, "Unauthorized: invalid token"));
  }
}
