import { Router } from "express";
import { db } from "@workspace/db";
import { blogPostsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  ListBlogPostsQueryParams,
  CreateBlogPostBody,
  GetBlogPostParams,
  UpdateBlogPostParams,
  UpdateBlogPostBody,
  DeleteBlogPostParams,
  ApproveBlogPostParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/blog", async (req, res) => {
  const parsed = ListBlogPostsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid query params" });
  }
  const { category, limit = 20, offset = 0 } = parsed.data;

  let query = db.select().from(blogPostsTable).$dynamic();
  if (category && category !== "all") {
    query = query.where(eq(blogPostsTable.category, category)) as typeof query;
  }
  const posts = await query.limit(limit).offset(offset).orderBy(blogPostsTable.createdAt);
  return res.json(posts);
});

router.post("/blog", async (req, res) => {
  const parsed = CreateBlogPostBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const [post] = await db
    .insert(blogPostsTable)
    .values({ ...parsed.data, status: "pending" })
    .returning();
  return res.status(201).json(post);
});

router.get("/blog/:id", async (req, res) => {
  const parsed = GetBlogPostParams.safeParse(req.params);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const [post] = await db
    .select()
    .from(blogPostsTable)
    .where(eq(blogPostsTable.id, parsed.data.id));
  if (!post) return res.status(404).json({ error: "Not found" });
  return res.json(post);
});

router.patch("/blog/:id", async (req, res) => {
  const paramsParsed = UpdateBlogPostParams.safeParse(req.params);
  if (!paramsParsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const bodyParsed = UpdateBlogPostBody.safeParse(req.body);
  if (!bodyParsed.success) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const [post] = await db
    .update(blogPostsTable)
    .set(bodyParsed.data)
    .where(eq(blogPostsTable.id, paramsParsed.data.id))
    .returning();
  if (!post) return res.status(404).json({ error: "Not found" });
  return res.json(post);
});

router.delete("/blog/:id", async (req, res) => {
  const parsed = DeleteBlogPostParams.safeParse(req.params);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  await db.delete(blogPostsTable).where(eq(blogPostsTable.id, parsed.data.id));
  return res.status(204).send();
});

router.post("/blog/:id/approve", async (req, res) => {
  const parsed = ApproveBlogPostParams.safeParse(req.params);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const [post] = await db
    .update(blogPostsTable)
    .set({ status: "approved" })
    .where(eq(blogPostsTable.id, parsed.data.id))
    .returning();
  if (!post) return res.status(404).json({ error: "Not found" });
  return res.json(post);
});

export default router;
