import { Post } from "../models/Post.js";
import { ApiError } from "../utils/apiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";

function applyPublishRules(post, newStatus) {
  if (newStatus === "published" && !post.publishedAt) post.publishedAt = new Date();
  if (newStatus === "draft") post.publishedAt = null;
}

// PUBLIC: list published posts (search by tag/q)
export const listPublished = asyncHandler(async (req, res) => {
  const { tag, q, page, limit } = req.query;
  const filter = { status: "published" };

  if (tag) filter.tags = tag.toLowerCase();
  if (q) filter.$or = [{ title: { $regex: q, $options: "i" } }, { content: { $regex: q, $options: "i" } }];

  const skip = (page - 1) * limit;
  const [items, total] = await Promise.all([
    Post.find(filter).sort({ publishedAt: -1 }).skip(skip).limit(limit).populate("author", "username"),
    Post.countDocuments(filter)
  ]);

  res.json({ success: true, page, limit, total, items });
});

// PUBLIC: view single published post
export const getPublishedById = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ _id: req.params.id, status: "published" }).populate("author", "username");
  if (!post) throw new ApiError(404, "Post not found");
  res.json({ success: true, post });
});

// PRIVATE: create post
export const createPost = asyncHandler(async (req, res) => {
  const { title, content, tags, status } = req.body;

  const post = await Post.create({
    title,
    content,
    tags: (tags || []).map(t => String(t).toLowerCase()),
    author: req.user.id,
    status,
    publishedAt: status === "published" ? new Date() : null
  });

  res.status(201).json({ success: true, post });
});

// PRIVATE: list own posts
export const listMyPosts = asyncHandler(async (req, res) => {
  const posts = await Post.find({ author: req.user.id }).sort({ createdAt: -1 });
  res.json({ success: true, items: posts });
});

// PRIVATE: get my post by id
export const getMyPostById = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ _id: req.params.id, author: req.user.id });
  if (!post) throw new ApiError(404, "Post not found");
  res.json({ success: true, post });
});

// PRIVATE: update my post
export const updateMyPost = asyncHandler(async (req, res) => {
  const post = await Post.findOne({ _id: req.params.id, author: req.user.id });
  if (!post) throw new ApiError(404, "Post not found");

  const { title, content, tags, status } = req.body;

  if (title !== undefined) post.title = title;
  if (content !== undefined) post.content = content;
  if (tags !== undefined) post.tags = tags.map(t => String(t).toLowerCase());
  if (status !== undefined) {
    post.status = status;
    applyPublishRules(post, status);
  }

  await post.save();
  res.json({ success: true, post });
});

// PRIVATE: delete my post
export const deleteMyPost = asyncHandler(async (req, res) => {
  const deleted = await Post.findOneAndDelete({ _id: req.params.id, author: req.user.id });
  if (!deleted) throw new ApiError(404, "Post not found");
  res.json({ success: true, message: "Deleted" });
});

// RBAC: admin can delete any post
export const adminDeleteAnyPost = asyncHandler(async (req, res) => {
  const deleted = await Post.findByIdAndDelete(req.params.id);
  if (!deleted) throw new ApiError(404, "Post not found");
  res.json({ success: true, message: "Admin deleted post" });
});
