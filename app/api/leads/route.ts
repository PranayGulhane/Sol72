import { NextResponse } from "next/server";
import { db, leadsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

export async function GET() {
  try {
    const leads = await db.select().from(leadsTable).orderBy(desc(leadsTable.createdAt));
    return NextResponse.json(leads);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch leads" }, { status: 500 });
  }
}
