import { ApiError } from "../utils/apiError.js";

export function permit(...roles) {
  return (req, res, next) => {
    if (!req.user) return next(new ApiError(401, "Unauthorized"));
    if (!roles.includes(req.user.role)) return next(new ApiError(403, "Forbidden: insufficient role"));
    next();
  };
}
