import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true, minlength: 3, maxlength: 140 },
    content: { type: String, required: true, minlength: 10 },
    tags: [{ type: String, trim: true, lowercase: true }],

    author: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    // статус публикации
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    publishedAt: { type: Date, default: null }
  },
  { timestamps: true }
);

export const Post = mongoose.model("Post", postSchema);
