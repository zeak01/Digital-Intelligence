import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
import { FlashcardCarousel } from "@/components/flashcards/flashcard-carousel";
import type { Flashcard } from "@/types/domain";

vi.mock("embla-carousel-react", () => ({
  default: () => [
    vi.fn(),
    {
      selectedScrollSnap: () => 0,
      scrollNext: vi.fn(),
      scrollPrev: vi.fn(),
      scrollTo: vi.fn(),
      on: vi.fn(),
      off: vi.fn(),
    },
  ],
}));

const SAMPLE_CARDS: Flashcard[] = [
  {
    id: "fc-1",
    courseId: "course-01",
    courseTitle: "Cybersecurity Fundamentals",
    question: "What does MFA stand for?",
    answer: "Multi-Factor Authentication.",
    practicalExample: "Password plus authenticator app code.",
    protectiveRecommendation: "Enable MFA on all critical accounts.",
    iconName: "Lock",
    orderIndex: 1,
  },
];

describe("FlashcardCarousel", () => {
  it("renders question and allows flipping and marking understood", () => {
    const onReviewSaved = vi.fn();
    render(
      <FlashcardCarousel cards={SAMPLE_CARDS} onReviewSaved={onReviewSaved} />
    );

    expect(screen.getByText("What does MFA stand for?")).toBeInTheDocument();
    expect(screen.getByText("Card 1 of 1")).toBeInTheDocument();

    const knowBtn = screen.getByRole("button", { name: /I Know This/i });
    fireEvent.click(knowBtn);

    expect(onReviewSaved).toHaveBeenCalledWith("fc-1", "understood");
  });
});
