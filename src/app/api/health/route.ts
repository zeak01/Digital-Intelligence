import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    status: "ok",
    service: "digital-intelligence",
    timestamp: new Date().toISOString(),
  });
}
