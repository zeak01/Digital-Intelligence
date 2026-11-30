import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { checkRateLimit } from "@/lib/security/rate-limit";

const VALID_ROLES = ["learner", "editor", "admin"] as const;
type DemoRole = (typeof VALID_ROLES)[number];

export async function POST(request: Request) {
  const body = await request.json();
  const { role, email, fullName } = body as {
    role: string;
    email?: string;
    fullName?: string;
  };

  // Validate role
  if (!VALID_ROLES.includes(role as DemoRole)) {
    return NextResponse.json({ error: "Invalid role" }, { status: 400 });
  }

  // Rate limit
  const rateLimitResult = checkRateLimit("demo-login", 10, 60000);

  if (!rateLimitResult.allowed) {
    return NextResponse.json(
      { error: "Too many requests" },
      { status: 429 }
    );
  }

  // Set demo session cookie
  const cookieStore = await cookies();
  cookieStore.set("di_demo_session", JSON.stringify({ role, email, fullName }), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 86400,
  });

  return NextResponse.json({ success: true, role });
}
