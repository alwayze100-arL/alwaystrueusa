import { Router } from "express";
import { db } from "@workspace/db";
import {
  donorsTable,
  donationsTable,
  blogPostsTable,
  contactMessagesTable,
} from "@workspace/db";
import { eq, count, sum, sql } from "drizzle-orm";

const router = Router();

router.get("/stats/summary", async (req, res) => {
  const [donorCount] = await db
    .select({ count: count() })
    .from(donorsTable)
    .where(eq(donorsTable.isActive, true));

  const [donationCount] = await db
    .select({ count: count(), total: sum(donationsTable.amount) })
    .from(donationsTable)
    .where(eq(donationsTable.status, "completed"));

  const [pendingPosts] = await db
    .select({ count: count() })
    .from(blogPostsTable)
    .where(eq(blogPostsTable.status, "pending"));

  const [unreadMessages] = await db
    .select({ count: count() })
    .from(contactMessagesTable)
    .where(eq(contactMessagesTable.isRead, false));

  const [subscriberCount] = await db
    .select({ count: count() })
    .from(donorsTable)
    .where(eq(donorsTable.type, "subscriber"));

  return res.json({
    totalDonors: donorCount?.count ?? 0,
    totalDonations: donationCount?.count ?? 0,
    totalRaised: Number(donationCount?.total ?? 0),
    pendingBlogPosts: pendingPosts?.count ?? 0,
    unreadMessages: unreadMessages?.count ?? 0,
    activeSubscribers: subscriberCount?.count ?? 0,
  });
});

router.get("/stats/recent-activity", async (req, res) => {
  const recentDonations = await db
    .select({
      id: donationsTable.id,
      type: sql<string>`'donation'`,
      description: sql<string>`'Donation received from ' || ${donationsTable.donorName}`,
      amount: donationsTable.amount,
      createdAt: donationsTable.createdAt,
    })
    .from(donationsTable)
    .orderBy(donationsTable.createdAt)
    .limit(5);

  const recentDonors = await db
    .select({
      id: donorsTable.id,
      type: sql<string>`'donor_signup'`,
      description: sql<string>`${donorsTable.name} || ' signed up as a ' || ${donorsTable.type}`,
      amount: sql<null>`NULL`,
      createdAt: donorsTable.createdAt,
    })
    .from(donorsTable)
    .orderBy(donorsTable.createdAt)
    .limit(5);

  const recentPosts = await db
    .select({
      id: blogPostsTable.id,
      type: sql<string>`'blog_post'`,
      description: sql<string>`'New post: ' || ${blogPostsTable.title}`,
      amount: sql<null>`NULL`,
      createdAt: blogPostsTable.createdAt,
    })
    .from(blogPostsTable)
    .orderBy(blogPostsTable.createdAt)
    .limit(5);

  const recentMessages = await db
    .select({
      id: contactMessagesTable.id,
      type: sql<string>`'contact_message'`,
      description: sql<string>`'Message from ' || ${contactMessagesTable.name} || ': ' || ${contactMessagesTable.subject}`,
      amount: sql<null>`NULL`,
      createdAt: contactMessagesTable.createdAt,
    })
    .from(contactMessagesTable)
    .orderBy(contactMessagesTable.createdAt)
    .limit(5);

  const all = [
    ...recentDonations,
    ...recentDonors,
    ...recentPosts,
    ...recentMessages,
  ]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    )
    .slice(0, 15);

  return res.json(all);
});

router.get("/stats/donations-by-month", async (req, res) => {
  const rows = await db
    .select({
      month: sql<string>`TO_CHAR(${donationsTable.createdAt}, 'YYYY-MM')`,
      total: sum(donationsTable.amount),
      count: count(),
    })
    .from(donationsTable)
    .where(eq(donationsTable.status, "completed"))
    .groupBy(sql`TO_CHAR(${donationsTable.createdAt}, 'YYYY-MM')`)
    .orderBy(sql`TO_CHAR(${donationsTable.createdAt}, 'YYYY-MM')`);

  return res.json(
    rows.map((r) => ({
      month: r.month,
      total: Number(r.total ?? 0),
      count: r.count,
    })),
  );
});

export default router;
