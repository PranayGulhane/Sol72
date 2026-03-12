import { NextResponse } from "next/server";
import { db, blogPostsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const posts = await db.select().from(blogPostsTable).orderBy(desc(blogPostsTable.createdAt));
    return NextResponse.json(posts);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}
