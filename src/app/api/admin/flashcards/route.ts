import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/security/rbac";
import { flashcardCreateSchema } from "@/lib/validations/schemas";
import {
  createFlashcardInStore,
  deleteFlashcardInStore,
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
      const parsed = flashcardCreateSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid flashcard" },
          { status: 400 }
        );
      }
      const card = createFlashcardInStore(parsed.data);
      return NextResponse.json({ flashcard: card }, { status: 201 });
    }

    if (action === "delete") {
      const { flashcardId } = body as { flashcardId?: string };
      if (!flashcardId) {
        return NextResponse.json(
          { error: "flashcardId is required" },
          { status: 400 }
        );
      }
      const ok = deleteFlashcardInStore(flashcardId);
      if (!ok) {
        return NextResponse.json(
          { error: "Flashcard not found" },
          { status: 404 }
        );
      }
      return NextResponse.json({ deleted: true });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
