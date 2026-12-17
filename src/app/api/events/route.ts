import { NextResponse } from "next/server";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server";

const eventSchema = z.object({
  event_type: z.enum(["page_view", "tool_use", "code_copy"]),
  target_slug: z.string().trim().min(1).max(200),
  target_type: z.enum(["article", "tool", "component", "page"]),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = eventSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.from("analytics_events").insert({
      event_type: parsed.data.event_type,
      target_slug: parsed.data.target_slug,
      target_type: parsed.data.target_type,
    });

    if (error) {
      return NextResponse.json({ ok: false }, { status: 500 });
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
}