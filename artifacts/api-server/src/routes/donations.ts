import { Router } from "express";
import { db } from "@workspace/db";
import { donationsTable } from "@workspace/db";
import {
  CreateDonationBody,
  CreateCheckoutSessionBody,
} from "@workspace/api-zod";
import { logger } from "../lib/logger";

const router = Router();

router.get("/donations", async (req, res) => {
  const donations = await db
    .select()
    .from(donationsTable)
    .orderBy(donationsTable.createdAt);
  return res.json(donations);
});

router.post("/donations", async (req, res) => {
  const parsed = CreateDonationBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input" });
  }
  const [donation] = await db
    .insert(donationsTable)
    .values(parsed.data)
    .returning();
  return res.status(201).json(donation);
});

router.post("/donations/checkout", async (req, res) => {
  const parsed = CreateCheckoutSessionBody.safeParse(req.body);
  if (!parsed.success) {
    return res.status(400).json({ error: "Invalid input" });
  }

  const { amount, donorName, donorEmail, schedule } = parsed.data;

  const stripeSecretKey = process.env.STRIPE_SECRET_KEY;
  if (!stripeSecretKey) {
    logger.warn("Stripe not configured — returning mock session");
    return res.json({
      sessionId: "mock_session_" + Date.now(),
      url: "/contribute?status=stripe_not_configured",
    });
  }

  try {
    const Stripe = (await import("stripe")).default;
    const stripe = new Stripe(stripeSecretKey);

    const domain = process.env.REPLIT_DOMAINS
      ? `https://${process.env.REPLIT_DOMAINS.split(",")[0]}`
      : "http://localhost:80";

    const sessionParams: Parameters<typeof stripe.checkout.sessions.create>[0] = {
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: "Donation to AlwaysTrueUSA",
              description: `${schedule === "monthly" ? "Monthly recurring" : "One-time"} donation`,
            },
            unit_amount: amount,
            ...(schedule === "monthly" ? { recurring: { interval: "month" } } : {}),
          },
          quantity: 1,
        },
      ],
      mode: schedule === "monthly" ? "subscription" : "payment",
      customer_email: donorEmail,
      success_url: `${domain}/contribute?status=success&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${domain}/contribute?status=cancelled`,
      metadata: {
        donorName,
        donorEmail,
        schedule,
      },
    };

    const session = await stripe.checkout.sessions.create(sessionParams);

    await db.insert(donationsTable).values({
      amount: amount / 100,
      currency: "usd",
      donorName,
      donorEmail,
      schedule,
      status: "pending",
      stripeSessionId: session.id,
    });

    return res.json({ sessionId: session.id, url: session.url ?? "" });
  } catch (err) {
    logger.error({ err }, "Stripe checkout error");
    return res.status(500).json({ error: "Payment processing failed" });
  }
});

export default router;
