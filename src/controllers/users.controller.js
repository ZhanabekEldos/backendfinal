import { User } from "../models/User.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const getProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user.id).select("-passwordHash");
  if (!user) throw new ApiError(404, "User not found");
  res.json({ success: true, user });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const { username, email } = req.body;

  if (email) {
    const exists = await User.findOne({ email, _id: { $ne: req.user.id } });
    if (exists) throw new ApiError(400, "Email already in use");
  }
  if (username) {
    const exists = await User.findOne({ username, _id: { $ne: req.user.id } });
    if (exists) throw new ApiError(400, "Username already in use");
  }

  const user = await User.findByIdAndUpdate(req.user.id, { $set: { username, email } }, { new: true })
    .select("-passwordHash");

  res.json({ success: true, user });
});
