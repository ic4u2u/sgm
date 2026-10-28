import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json().catch(() => ({}));
    return NextResponse.json({
      ok: true,
      event: body.event || "unknown",
      ts: new Date().toISOString(),
    });
  } catch {
    return NextResponse.json({ ok: true });
  }
}
