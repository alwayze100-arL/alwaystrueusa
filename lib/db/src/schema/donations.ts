import { pgTable, text, serial, timestamp, real } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const donationsTable = pgTable("donations", {
  id: serial("id").primaryKey(),
  amount: real("amount").notNull(),
  currency: text("currency").notNull().default("usd"),
  donorName: text("donor_name").notNull(),
  donorEmail: text("donor_email").notNull(),
  schedule: text("schedule").notNull().default("one_time"),
  status: text("status").notNull().default("pending"),
  stripeSessionId: text("stripe_session_id"),
  cryptoType: text("crypto_type"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

export const insertDonationSchema = createInsertSchema(donationsTable).omit({ id: true, createdAt: true });
export type InsertDonation = z.infer<typeof insertDonationSchema>;
export type Donation = typeof donationsTable.$inferSelect;
