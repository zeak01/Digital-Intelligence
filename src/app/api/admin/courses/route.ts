import { NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/security/rbac";
import { courseCreateSchema } from "@/lib/validations/schemas";
import {
  createCourseInStore,
  updateCourseStatusInStore,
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
      const parsed = courseCreateSchema.safeParse(body);
      if (!parsed.success) {
        return NextResponse.json(
          { error: parsed.error.issues[0]?.message || "Invalid course data" },
          { status: 400 }
        );
      }
      const created = createCourseInStore(parsed.data);
      return NextResponse.json({ course: created }, { status: 201 });
    }

    if (action === "update-status") {
      const { courseId, status } = body as {
        courseId?: string;
        status?: "draft" | "published" | "archived";
      };
      if (
        !courseId ||
        !status ||
        !["draft", "published", "archived"].includes(status)
      ) {
        return NextResponse.json(
          { error: "Invalid course status update" },
          { status: 400 }
        );
      }
      const updated = updateCourseStatusInStore(courseId, status);
      if (!updated) {
        return NextResponse.json({ error: "Course not found" }, { status: 404 });
      }
      return NextResponse.json({ course: updated });
    }

    return NextResponse.json({ error: "Unknown action" }, { status: 400 });
  } catch {
    return NextResponse.json({ error: "Internal error" }, { status: 500 });
  }
}
