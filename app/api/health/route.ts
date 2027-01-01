import { NextResponse } from "next/server";

export function GET() {
  return NextResponse.json({
    status: "ok",
    service: "AI Intelligence Hub",
    timestamp: new Date().toISOString()
  });
}
