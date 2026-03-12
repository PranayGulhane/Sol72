import { NextResponse } from "next/server";
import { db, contactsTable, quotesTable, leadsTable, blogPostsTable } from "@workspace/db";
import { count, eq } from "drizzle-orm";

export async function GET() {
  try {
    const [[contacts], [quotes], [leads], [publishedPosts]] = await Promise.all([
      db.select({ count: count() }).from(contactsTable),
      db.select({ count: count() }).from(quotesTable),
      db.select({ count: count() }).from(leadsTable),
      db.select({ count: count() }).from(blogPostsTable).where(eq(blogPostsTable.published, true)),
    ]);
    return NextResponse.json({
      totalContacts: contacts.count,
      totalQuotes: quotes.count,
      totalLeads: leads.count,
      publishedBlogPosts: publishedPosts.count,
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch stats" }, { status: 500 });
  }
}
