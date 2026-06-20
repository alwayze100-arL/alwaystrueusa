import { Router } from "express";
import { db } from "@workspace/db";
import { newsItemsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  ListNewsQueryParams,
  CreateNewsItemBody,
  DeleteNewsItemParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/news", async (req, res) => {
  const parsed = ListNewsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid query params" });
  }
  const { category, limit = 20 } = parsed.data;

  let query = db.select().from(newsItemsTable).$dynamic();
  if (category && category !== "all") {
    query = query.where(eq(newsItemsTable.category, category)) as typeof query;
  }
  const items = await query.limit(limit).orderBy(newsItemsTable.publishedAt);
  return res.json(items);
});

router.post("/news", async (req, res) => {
  const parsed = CreateNewsItemBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const [item] = await db
    .insert(newsItemsTable)
    .values(parsed.data)
    .returning();
  return res.status(201).json(item);
});

router.delete("/news/:id", async (req, res) => {
  const parsed = DeleteNewsItemParams.safeParse(req.params);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  await db.delete(newsItemsTable).where(eq(newsItemsTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
