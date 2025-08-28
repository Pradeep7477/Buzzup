// app/api/log-activity/route.ts
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const body = await req.json();

  // ✅ extract IP from headers (works in production with reverse proxy like Vercel/NGINX)
  const forwardedFor = req.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  // ✅ extract User-Agent
  const userAgent = req.headers.get("user-agent") || "unknown";

  const logEntry = {
    ...body,
    ip,
    userAgent,
  };

  console.log("Activity log:", JSON.stringify(logEntry, null, 2));

  return NextResponse.json({ success: true });
}
