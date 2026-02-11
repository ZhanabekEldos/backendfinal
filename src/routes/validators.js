import Joi from "joi";

export const registerSchema = Joi.object({
  body: Joi.object({
    username: Joi.string().min(3).max(30).required(),
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(72).required()
  }),
  params: Joi.object({}),
  query: Joi.object({})
});

export const loginSchema = Joi.object({
  body: Joi.object({
    email: Joi.string().email().required(),
    password: Joi.string().min(6).max(72).required()
  }),
  params: Joi.object({}),
  query: Joi.object({})
});

export const updateProfileSchema = Joi.object({
  body: Joi.object({
    username: Joi.string().min(3).max(30),
    email: Joi.string().email()
  }).min(1),
  params: Joi.object({}),
  query: Joi.object({})
});

export const createPostSchema = Joi.object({
  body: Joi.object({
    title: Joi.string().min(3).max(140).required(),
    content: Joi.string().min(10).required(),
    tags: Joi.array().items(Joi.string().max(30)).default([]),
    status: Joi.string().valid("draft", "published").default("draft")
  }),
  params: Joi.object({}),
  query: Joi.object({})
});

export const updatePostSchema = Joi.object({
  body: Joi.object({
    title: Joi.string().min(3).max(140),
    content: Joi.string().min(10),
    tags: Joi.array().items(Joi.string().max(30)),
    status: Joi.string().valid("draft", "published")
  }).min(1),
  params: Joi.object({ id: Joi.string().hex().length(24).required() }),
  query: Joi.object({})
});

export const idParamSchema = Joi.object({
  body: Joi.object({}),
  params: Joi.object({ id: Joi.string().hex().length(24).required() }),
  query: Joi.object({})
});

export const publicPostsQuerySchema = Joi.object({
  body: Joi.object({}),
  params: Joi.object({}),
  query: Joi.object({
    tag: Joi.string().max(30),
    q: Joi.string().max(100),
    page: Joi.number().integer().min(1).default(1),
    limit: Joi.number().integer().min(1).max(50).default(10)
  })
});
