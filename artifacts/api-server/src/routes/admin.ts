import { Router } from "express";
import { db } from "@workspace/db";
import { calendarEventsTable } from "@workspace/db";
import { eq } from "drizzle-orm";
import {
  CreateCalendarEventBody,
  DeleteCalendarEventParams,
} from "@workspace/api-zod";

const router = Router();

router.get("/admin/events", async (req, res) => {
  const events = await db
    .select()
    .from(calendarEventsTable)
    .orderBy(calendarEventsTable.date);
  return res.json(events);
});

router.post("/admin/events", async (req, res) => {
  const parsed = CreateCalendarEventBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const [event] = await db
    .insert(calendarEventsTable)
    .values(parsed.data)
    .returning();
  return res.status(201).json(event);
});

router.delete("/admin/events/:id", async (req, res) => {
  const parsed = DeleteCalendarEventParams.safeParse(req.params);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid id" });
  }
  await db
    .delete(calendarEventsTable)
    .where(eq(calendarEventsTable.id, parsed.data.id));
  return res.status(204).send();
});

export default router;
