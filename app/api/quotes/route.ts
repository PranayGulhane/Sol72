import { NextRequest, NextResponse } from "next/server";
import { db, quotesTable } from "@workspace/db";
import { desc } from "drizzle-orm";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, projectType, budget, timeline, description } = body;
    if (!name || !email || !projectType || !description) {
      return NextResponse.json({ error: "Required fields missing" }, { status: 400 });
    }
    const [quote] = await db.insert(quotesTable).values({ name, email, company: company ?? null, projectType, budget: budget ?? null, timeline: timeline ?? null, description }).returning();
    return NextResponse.json(quote, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to save quote" }, { status: 500 });
  }
}

export async function GET() {
  try {
    const quotes = await db.select().from(quotesTable).orderBy(desc(quotesTable.createdAt));
    return NextResponse.json(quotes);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch quotes" }, { status: 500 });
  }
}
