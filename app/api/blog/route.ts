import { NextRequest, NextResponse } from "next/server";
import { db, blogPostsTable } from "@workspace/db";
import { eq, desc } from "drizzle-orm";

export async function GET() {
  try {
    const posts = await db.select().from(blogPostsTable).where(eq(blogPostsTable.published, true)).orderBy(desc(blogPostsTable.createdAt));
    return NextResponse.json(posts);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch posts" }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { title, slug, excerpt, content, coverImage, category, published } = body;
    if (!title || !slug || !content) {
      return NextResponse.json({ error: "Title, slug, and content are required" }, { status: 400 });
    }
    const [post] = await db.insert(blogPostsTable).values({ title, slug, excerpt: excerpt ?? null, content, coverImage: coverImage ?? null, category: category ?? null, published: published ?? false }).returning();
    return NextResponse.json(post, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to create post" }, { status: 500 });
  }
}
