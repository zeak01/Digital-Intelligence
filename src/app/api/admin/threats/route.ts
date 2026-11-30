import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/security/rbac";
import { threatCreateSchema } from "@/lib/validations/schemas";
import {
  createThreatInStore,
  updateThreatInStore,
} from "@/lib/data/repository";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== "admin" && user.role !== "editor")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { action } = body as { action?: string };

    if (action === "create") {
      const parsed = threatCreateSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid threat data" },
          { status: 400 }
        );
      }
      const threat = createThreatInStore(parsed.data);
      return NextResponse.json({ threat }, { status: 201 });
    }

    if (action === "update") {
      const { threatId, isPublished, verificationStatus, severity } = body as {
        threatId?: string;
        isPublished?: boolean;
        verificationStatus?: "verified" | "developing" | "unverified";
        severity?: "Critical" | "High" | "Medium" | "Low" | "Informational";
      };
      if (!threatId) {
        return NextResponse.json(
          { error: "threatId is required" },
          { status: 400 }
        );
      }
      const updated = updateThreatInStore(threatId, {
        isPublished,
        verificationStatus,
        severity,
      });
      if (!updated) {
        return NextResponse.json({ error: "Threat not found" }, { status: 404 });
      }
      return NextResponse.json({ threat: updated });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
