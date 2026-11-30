import { describe, expect, it } from "vitest";
import { COURSES_SEED } from "@/lib/data/courses-seed";
import { FLASHCARDS_SEED } from "@/lib/data/flashcards-seed";
import { QUIZZES_SEED } from "@/lib/data/quizzes-seed";
import {
  GLOSSARY_SEED,
  NEWS_SEED,
  THREATS_SEED,
} from "@/lib/data/intelligence-seed";
import { checkRateLimit } from "@/lib/security/rate-limit";
import { sanitizePlainText, sanitizeUrl } from "@/lib/security/sanitize";
import {
  newsletterSchema,
  quizSubmissionSchema,
} from "@/lib/validations/schemas";

describe("Digital Intelligence Seed Content Standards", () => {
  it("provides at least 12 courses with 10 flashcards and 5 quiz questions each", () => {
    expect(COURSES_SEED.length).toBeGreaterThanOrEqual(12);
    for (const course of COURSES_SEED) {
      const cards = FLASHCARDS_SEED.filter((f) => f.courseId === course.id);
      const quiz = QUIZZES_SEED.find((q) => q.courseId === course.id);
      expect(cards.length).toBeGreaterThanOrEqual(10);
      expect(quiz).toBeDefined();
      expect(quiz!.questions.length).toBeGreaterThanOrEqual(5);
    }
  });

  it("provides at least 15 glossary terms, 8 threat reports, and 5 news items", () => {
    expect(GLOSSARY_SEED.length).toBeGreaterThanOrEqual(15);
    expect(THREATS_SEED.length).toBeGreaterThanOrEqual(8);
    expect(NEWS_SEED.length).toBeGreaterThanOrEqual(5);
  });
});

describe("Security & Validation Helpers", () => {
  it("sanitizes angle brackets and unsafe URLs", () => {
    expect(sanitizePlainText("<script>alert(1)</script>")).toBe(
      "scriptalert(1)/script"
    );
    expect(sanitizeUrl("javascript:alert(1)")).toBe("#");
    expect(sanitizeUrl("https://www.cisa.gov/mfa")).toBe(
      "https://www.cisa.gov/mfa"
    );
  });

  it("enforces rate limiting after threshold", () => {
    const key = `test-${Date.now()}`;
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(true);
    expect(checkRateLimit(key, 2, 10_000).allowed).toBe(false);
  });

  it("validates newsletter and quiz payloads with Zod", () => {
    expect(newsletterSchema.safeParse({ email: "invalid" }).success).toBe(
      false
    );
    expect(
      newsletterSchema.safeParse({ email: "user@example.com" }).success
    ).toBe(true);
    expect(
      quizSubmissionSchema.safeParse({
        courseSlug: "cybersecurity-fundamentals",
        answers: { q1: "opt1" },
      }).success
    ).toBe(true);
  });
});
