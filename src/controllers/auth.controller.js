import bcrypt from "bcrypt";
import { User } from "../models/User.js";
import { ApiError } from "../utils/apiError.js";
import { signToken } from "../utils/jwt.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { sendWelcomeEmail } from "../utils/email.js";

export const register = asyncHandler(async (req, res) => {
  const { username, email, password } = req.body;

  const exists = await User.findOne({ $or: [{ email }, { username }] });
  if (exists) throw new ApiError(400, "User with this email or username already exists");

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await User.create({ username, email, passwordHash, role: "user" });

  // SMTP Advanced
  await sendWelcomeEmail(user.email, user.username);

  res.status(201).json({ success: true, message: "Registered", user: { id: user._id, username, email } });
});

export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) throw new ApiError(401, "Invalid credentials");

  const ok = await bcrypt.compare(password, user.passwordHash);
  if (!ok) throw new ApiError(401, "Invalid credentials");

  const token = signToken({ id: String(user._id), role: user.role });
  res.json({ success: true, token });
});
