import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/security/rbac";
import { updateNewsStatusInStore } from "@/lib/data/repository";

export async function POST(request: Request) {
  try {
    const user = await getCurrentUser();
    if (!user || (user.role !== "admin" && user.role !== "editor")) {
      return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    }

    const body = await request.json();
    const { action, newsId, status } = body as {
      action?: string;
      newsId?: string;
      status?: "pending" | "approved" | "rejected";
    };

    if (action === "update-status") {
      if (
        !newsId ||
        !status ||
        !["pending", "approved", "rejected"].includes(status)
      ) {
        return NextResponse.json(
          { error: "Invalid news update payload" },
          { status: 400 }
        );
      }
      const updated = updateNewsStatusInStore(newsId, status);
      if (!updated) {
        return NextResponse.json({ error: "Article not found" }, { status: 404 });
      }
      return NextResponse.json({ article: updated });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
