import { ApiError } from "../utils/apiError.js";
export function notFound(req, res, next) {
  next(new ApiError(404, `Not found: ${req.method} ${req.originalUrl}`));
}
