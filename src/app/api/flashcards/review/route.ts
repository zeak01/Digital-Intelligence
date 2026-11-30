import { NextResponse } from "next/server";
import { flashcardReviewSchema } from "@/lib/validations/schemas";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const result = flashcardReviewSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", issues: result.error.issues },
        { status: 400 }
      );
    }

    const { flashcardId, status } = result.data;

    const rateLimitResult = checkRateLimit("fc-review", 60, 60000);

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: "Rate limit exceeded. Please try again later." },
        { status: 429 }
      );
    }

    // Demo mode: return success without persisting
    return NextResponse.json({ saved: true, flashcardId, status });
  } catch {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}
