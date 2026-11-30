import { NextResponse } from "next/server";
import { cookies } from "next/headers";

export async function POST() {
  const cookieStore = await cookies();

  cookieStore.set("di_demo_session", "", { maxAge: 0 });
  cookieStore.set("di_learner_progress", "", { maxAge: 0 });

  return NextResponse.json({ success: true });
}
