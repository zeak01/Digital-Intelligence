import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/security/rbac";
import { updateDemoUserInStore } from "@/lib/data/repository";
import type { UserRole } from "@/types/domain";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { userId, role, isSuspended } = body as {
      userId?: string;
      role?: UserRole;
      isSuspended?: boolean;
    };

    if (!userId) {
      return NextResponse.json({ error: "userId is required" }, { status: 400 });
    }

    const updated = updateDemoUserInStore(userId, { role, isSuspended });
    if (!updated) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({ user: updated });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
