import nodemailer from "nodemailer";
import { env } from "../config/env.js";

export function getTransporter() {
  if (!env.SMTP_HOST) return null;

  return nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: Number(env.SMTP_PORT || 587),
    secure: false,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS }
  });
}

export async function sendWelcomeEmail(to, username) {
  const transporter = getTransporter();
  if (!transporter) return;

  await transporter.sendMail({
    from: env.EMAIL_FROM,
    to,
    subject: "Welcome to Personal Blog!",
    text: `Hi ${username}! Your account has been created successfully.`
  });
}
