import { NextResponse } from "next/server";
import { quizSubmissionSchema } from "@/lib/validations/schemas";
import { getServerQuizByCourseSlug } from "@/lib/data/repository";
import { checkRateLimit } from "@/lib/security/rate-limit";

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const parsed = quizSubmissionSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid submission data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const { courseSlug, answers } = parsed.data;

    const rateLimitResult = checkRateLimit("quiz-submit", 20, 60000);

    if (!rateLimitResult.allowed) {
      return NextResponse.json(
        { error: "Too many submissions. Please try again later." },
        { status: 429 }
      );
    }

    const quiz = await getServerQuizByCourseSlug(courseSlug);

    if (!quiz) {
      return NextResponse.json(
        { error: "Quiz not found" },
        { status: 404 }
      );
    }

    // Grade: only reveal correct answers AFTER submission
    const results = quiz.questions.map((question) => {
      const selectedOptionId = answers[question.id] ?? null;
      const isCorrect = selectedOptionId === question.correctOptionId;

      return {
        questionId: question.id,
        prompt: question.prompt,
        selectedOptionId,
        correctOptionId: question.correctOptionId,
        isCorrect,
        explanation: question.explanation,
      };
    });

    const totalCount = quiz.questions.length;
    const correctCount = results.filter((r) => r.isCorrect).length;
    const scorePercent = Math.round((correctCount / totalCount) * 100);
    const passed = scorePercent >= quiz.passingScorePercent;

    return NextResponse.json({
      courseSlug,
      scorePercent,
      correctCount,
      totalCount,
      passed,
      passingScorePercent: quiz.passingScorePercent,
      results,
    });
  } catch {
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
