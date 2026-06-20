import { Router } from "express";
import { db } from "@workspace/db";
import {
  donorsTable,
  insertDonorSchema,
} from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  ListDonorsQueryParams,
  CreateDonorBody,
  GetDonorParams,
  UpdateDonorParams,
  UpdateDonorBody,
  DeleteDonorParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/donors", async (req, res) => {
  const parsed = ListDonorsQueryParams.safeParse(req.query);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid query params" });
  }
  const { type, limit = 50, offset = 0 } = parsed.data;

  let query = db.select().from(donorsTable).$dynamic();
  if (type && type !== "all") {
    query = query.where(eq(donorsTable.type, type)) as typeof query;
  }
  const donors = await query.limit(limit).offset(offset);
  return res.json(donors);
});

router.post("/donors", async (req, res) => {
  const parsed = CreateDonorBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const [donor] = await db
    .insert(donorsTable)
    .values(parsed.data)
    .returning();
  return res.status(201).json(donor);
});

router.get("/donors/:id", async (req, res) => {
  const parsed = GetDonorParams.safeParse(req.params);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const [donor] = await db
    .select()
    .from(donorsTable)
    .where(eq(donorsTable.id, parsed.data.id));
  if (!donor) return res.status(404).json({ error: "Not found" });
  return res.json(donor);
});

router.patch("/donors/:id", async (req, res) => {
  const paramsParsed = UpdateDonorParams.safeParse(req.params);
  if (!paramsParsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  const bodyParsed = UpdateDonorBody.safeParse(req.body);
  if (!bodyParsed.success) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const [donor] = await db
    .update(donorsTable)
    .set(bodyParsed.data)
    .where(eq(donorsTable.id, paramsParsed.data.id))
    .returning();
  if (!donor) return res.status(404).json({ error: "Not found" });
  return res.json(donor);
});

router.delete("/donors/:id", async (req, res) => {
  const parsed = DeleteDonorParams.safeParse(req.params);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  await db.delete(donorsTable).where(eq(donorsTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
