import { NextRequest, NextResponse } from "next/server";
import Groq from "groq-sdk";
import { db, leadsTable } from "@workspace/db";

const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

const SYSTEM_PROMPT = `You are a helpful virtual sales assistant for Solution72, a software development and AI services company. Your goal is to help visitors learn about our services and capture their project requirements.

Our services include:
- Website Development (corporate sites, landing pages, marketing websites)
- Web Applications (SaaS platforms, dashboards, internal tools)
- ERP Systems (HR, inventory, finance, CRM modules)
- E-Commerce Development (online stores, payment integrations)
- Power BI Dashboards (KPI monitoring, business intelligence)
- Analytics Dashboards (data pipelines, visualization)
- Generative AI - Intelligent Agents (workflow automation)
- Generative AI - Chatbots (customer support, knowledge management)
- Generative AI - Voice Agents (call automation)

Be helpful, professional, and enthusiastic. Guide users toward understanding which service fits their needs. When a user seems interested, try to collect their name, email, company, service of interest, project description, budget, and timeline.

When you have collected name and email, include leadData in your JSON.

Respond ONLY in JSON format: { "message": "your response here", "leadData": null } or when lead is captured: { "message": "thank you message", "leadData": { "name": "...", "email": "...", "company": "...", "service": "...", "projectDescription": "...", "budget": "...", "timeline": "..." } }`;

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { message, conversationHistory = [] } = body;

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    const messages: Groq.Chat.ChatCompletionMessageParam[] = [
      { role: "system", content: SYSTEM_PROMPT },
      ...conversationHistory.map((h: { role: string; content: string }) => ({
        role: h.role as "user" | "assistant",
        content: h.content,
      })),
      { role: "user", content: message },
    ];

    const completion = await groq.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      messages,
      max_tokens: 1024,
      temperature: 0.7,
    });

    const rawReply = completion.choices[0]?.message?.content ?? '{"message": "I\'m sorry, I could not process that. Please try again.", "leadData": null}';

    let reply = rawReply;
    let leadCaptured = false;

    try {
      const jsonMatch = rawReply.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        reply = parsed.message ?? rawReply;

        if (parsed.leadData?.name && parsed.leadData?.email) {
          leadCaptured = true;
          await db.insert(leadsTable).values({
            name: parsed.leadData.name,
            email: parsed.leadData.email,
            company: parsed.leadData.company ?? null,
            service: parsed.leadData.service ?? null,
            projectDescription: parsed.leadData.projectDescription ?? null,
            budget: parsed.leadData.budget ?? null,
            timeline: parsed.leadData.timeline ?? null,
          });
        }
      }
    } catch {
      reply = rawReply;
    }

    return NextResponse.json({ reply, leadCaptured });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json({ reply: "Sorry, I'm having trouble connecting. Please use our contact form.", leadCaptured: false });
  }
}
