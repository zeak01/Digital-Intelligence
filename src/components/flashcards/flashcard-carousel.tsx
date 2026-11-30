"use client";

import * as React from "react";
import useEmblaCarousel from "embla-carousel-react";
import { motion } from "motion/react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Lightbulb,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import type { Flashcard } from "@/types/domain";

interface FlashcardCarouselProps {
  cards: Flashcard[];
  initialReviews?: Record<string, "understood" | "review_again">;
  compact?: boolean;
  onReviewSaved?: (
    flashcardId: string,
    status: "understood" | "review_again"
  ) => void;
}

export function FlashcardCarousel({
  cards,
  initialReviews = {},
  compact = false,
  onReviewSaved,
}: FlashcardCarouselProps) {
  const [deck, setDeck] = React.useState<Flashcard[]>(cards);
  const [reviewOnly, setReviewOnly] = React.useState(false);
  const [reviews, setReviews] =
    React.useState<Record<string, "understood" | "review_again">>(
      initialReviews
    );
  const [flippedIds, setFlippedIds] = React.useState<Record<string, boolean>>(
    {}
  );
  const [selectedIndex, setSelectedIndex] = React.useState(0);
  const [showSummary, setShowSummary] = React.useState(false);

  React.useEffect(() => {
    setDeck(cards);
    setSelectedIndex(0);
    setShowSummary(false);
  }, [cards]);

  const displayedDeck = React.useMemo(() => {
    if (!reviewOnly) return deck;
    const filtered = deck.filter((c) => reviews[c.id] === "review_again");
    return filtered.length > 0 ? filtered : deck;
  }, [deck, reviewOnly, reviews]);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    align: "center",
    watchDrag: true,
  });

  React.useEffect(() => {
    if (!emblaApi) return;
    const onSelect = () => {
      setSelectedIndex(emblaApi.selectedScrollSnap());
    };
    emblaApi.on("select", onSelect);
    onSelect();
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi]);

  const currentCard = displayedDeck[selectedIndex];

  const toggleFlip = React.useCallback((id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  }, []);

  const handlePrev = React.useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const handleNext = React.useCallback(() => {
    if (selectedIndex >= displayedDeck.length - 1) {
      setShowSummary(true);
    } else {
      emblaApi?.scrollNext();
    }
  }, [emblaApi, selectedIndex, displayedDeck.length]);

  const handleShuffle = () => {
    const copy = [...deck];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    setDeck(copy);
    setFlippedIds({});
    setShowSummary(false);
    emblaApi?.scrollTo(0);
  };

  const handleRestart = () => {
    setDeck(cards);
    setFlippedIds({});
    setReviewOnly(false);
    setShowSummary(false);
    emblaApi?.scrollTo(0);
  };

  const handleMarkCard = async (
    flashcardId: string,
    status: "understood" | "review_again"
  ) => {
    setReviews((prev) => ({ ...prev, [flashcardId]: status }));
    onReviewSaved?.(flashcardId, status);

    try {
      await fetch("/api/flashcards/review", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ flashcardId, status }),
      });
    } catch {
      // Non-blocking save; UI state remains responsive
    }

    if (selectedIndex < displayedDeck.length - 1) {
      emblaApi?.scrollNext();
    } else {
      setShowSummary(true);
    }
  };

  // Keyboard navigation
  const containerRef = React.useRef<HTMLDivElement>(null);
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (!currentCard) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === " " || e.key === "Enter") {
      if ((e.target as HTMLElement).tagName !== "BUTTON") {
        e.preventDefault();
        toggleFlip(currentCard.id);
      }
    }
  };

  const totalReviewed = displayedDeck.filter((c) => reviews[c.id]).length;
  const understoodCount = displayedDeck.filter(
    (c) => reviews[c.id] === "understood"
  ).length;
  const reviewAgainCount = displayedDeck.filter(
    (c) => reviews[c.id] === "review_again"
  ).length;
  const learningPercent =
    displayedDeck.length > 0
      ? Math.round((understoodCount / displayedDeck.length) * 100)
      : 0;

  if (displayedDeck.length === 0) {
    return (
      <div className="rounded-2xl border border-border bg-surface-elevated p-8 text-center">
        <p className="text-sm text-muted-foreground">
          No flashcards available in this deck yet.
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label="Interactive flashcard deck"
      className="space-y-5 focus:outline-none"
    >
      {/* Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Badge variant="cyan" className="font-mono">
            Card {Math.min(selectedIndex + 1, displayedDeck.length)} of{" "}
            {displayedDeck.length}
          </Badge>
          <span className="text-xs text-muted-foreground hidden sm:inline">
            Use arrow keys to navigate, Space/Click to flip
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {reviewAgainCount > 0 && (
            <Button
              type="button"
              variant={reviewOnly ? "default" : "outline"}
              size="sm"
              onClick={() => {
                setReviewOnly((v) => !v);
                setShowSummary(false);
                emblaApi?.scrollTo(0);
              }}
            >
              <Filter className="h-3.5 w-3.5" />
              Review Again ({reviewAgainCount})
            </Button>
          )}
          <Button type="button" variant="outline" size="sm" onClick={handleShuffle}>
            <Shuffle className="h-3.5 w-3.5" />
            Shuffle
          </Button>
          <Button type="button" variant="outline" size="sm" onClick={handleRestart}>
            <RotateCcw className="h-3.5 w-3.5" />
            Restart
          </Button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-xs text-muted-foreground">
          <span>
            Mastery: {understoodCount}/{displayedDeck.length} understood
          </span>
          <span className="font-semibold text-[#168BFF]">{learningPercent}%</span>
        </div>
        <Progress value={learningPercent} aria-label="Flashcard mastery progress" />
      </div>

      {/* Completion Summary View */}
      {showSummary ? (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-2xl border border-[#168BFF]/30 bg-surface-elevated p-8 text-center shadow-sm space-y-6"
        >
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#168BFF]/15 text-[#168BFF]">
            <Sparkles className="h-7 w-7" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-foreground">
              Deck Session Complete
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Here is your retention summary for this cybersecurity deck.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-2xl font-bold text-foreground">{totalReviewed}</p>
              <p className="text-xs text-muted-foreground">Cards Reviewed</p>
            </div>
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-4">
              <p className="text-2xl font-bold text-emerald-500">
                {understoodCount}
              </p>
              <p className="text-xs text-muted-foreground">Understood</p>
            </div>
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-4">
              <p className="text-2xl font-bold text-amber-500">
                {reviewAgainCount}
              </p>
              <p className="text-xs text-muted-foreground">Need Revision</p>
            </div>
            <div className="rounded-xl border border-[#168BFF]/30 bg-[#168BFF]/5 p-4">
              <p className="text-2xl font-bold text-[#168BFF]">
                {learningPercent}%
              </p>
              <p className="text-xs text-muted-foreground">Learning Score</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3">
            {reviewAgainCount > 0 && (
              <Button
                type="button"
                onClick={() => {
                  setReviewOnly(true);
                  setShowSummary(false);
                  emblaApi?.scrollTo(0);
                }}
              >
                Revisit Cards Marked for Review ({reviewAgainCount})
              </Button>
            )}
            <Button type="button" variant="outline" onClick={handleRestart}>
              <RotateCcw className="h-4 w-4" />
              Practice Full Deck Again
            </Button>
          </div>
        </motion.div>
      ) : (
        <>
          {/* Embla Carousel Viewport */}
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {displayedDeck.map((card) => {
                const isFlipped = Boolean(flippedIds[card.id]);
                const savedStatus = reviews[card.id];

                return (
                  <div
                    key={card.id}
                    className="min-w-0 flex-[0_0_100%] px-1 sm:px-2"
                  >
                    <div className="perspective-1000">
                      <div
                        role="button"
                        tabIndex={0}
                        aria-label={
                          isFlipped
                            ? `Flashcard answer: ${card.answer}. Click to show question.`
                            : `Flashcard question: ${card.question}. Click to reveal answer.`
                        }
                        onClick={() => toggleFlip(card.id)}
                        onKeyDown={(e) => {
                          if (e.key === "Enter" || e.key === " ") {
                            e.preventDefault();
                            toggleFlip(card.id);
                          }
                        }}
                        className={cn(
                          "relative w-full preserve-3d transition-transform duration-500 cursor-pointer rounded-2xl",
                          compact ? "min-h-[320px]" : "min-h-[380px]",
                          isFlipped && "rotate-y-180"
                        )}
                      >
                        {/* Front Face */}
                        <div className="backface-hidden absolute inset-0 flex flex-col justify-between rounded-2xl border border-border bg-gradient-to-br from-surface-elevated to-surface p-6 sm:p-8 shadow-sm">
                          <div className="flex items-center justify-between gap-2">
                            <Badge variant="default">
                              {card.courseTitle || "Cybersecurity Concept"}
                            </Badge>
                            {savedStatus === "understood" && (
                              <Badge variant="low">
                                <CheckCircle2 className="h-3 w-3" />
                                Understood
                              </Badge>
                            )}
                            {savedStatus === "review_again" && (
                              <Badge variant="medium">Review Again</Badge>
                            )}
                          </div>

                          <div className="my-auto py-6 text-center space-y-3">
                            <p className="text-xs font-semibold uppercase tracking-widest text-[#19D3E5]">
                              Question / Concept
                            </p>
                            <h3 className="text-xl sm:text-2xl font-bold text-foreground leading-snug max-w-2xl mx-auto">
                              {card.question}
                            </h3>
                          </div>

                          <div className="flex items-center justify-center">
                            <span className="inline-flex items-center gap-2 rounded-full border border-border bg-background/80 px-4 py-1.5 text-xs font-medium text-muted-foreground">
                              Click card to flip and reveal explanation
                            </span>
                          </div>
                        </div>

                        {/* Back Face */}
                        <div className="backface-hidden rotate-y-180 absolute inset-0 flex flex-col justify-between rounded-2xl border border-[#168BFF]/40 bg-surface-elevated p-6 sm:p-8 shadow-md overflow-y-auto">
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs font-semibold uppercase tracking-widest text-[#168BFF] mb-1">
                                Explanation
                              </p>
                              <p className="text-sm sm:text-base font-medium text-foreground leading-relaxed">
                                {card.answer}
                              </p>
                            </div>

                            <div className="grid gap-3 sm:grid-cols-2">
                              <div className="rounded-xl border border-border bg-surface p-3.5">
                                <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-500 mb-1">
                                  <Lightbulb className="h-3.5 w-3.5" />
                                  Practical Example
                                </p>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                  {card.practicalExample}
                                </p>
                              </div>

                              <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-3.5">
                                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500 mb-1">
                                  <ShieldCheck className="h-3.5 w-3.5" />
                                  Protective Recommendation
                                </p>
                                <p className="text-xs text-muted-foreground leading-relaxed">
                                  {card.protectiveRecommendation}
                                </p>
                              </div>
                            </div>
                          </div>

                          <div
                            className="mt-4 flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-border"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="text-xs text-muted-foreground">
                              Did you master this concept?
                            </span>
                            <div className="flex items-center gap-2">
                              <Button
                                type="button"
                                size="sm"
                                variant="outline"
                                className="border-amber-500/40 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10"
                                onClick={() =>
                                  handleMarkCard(card.id, "review_again")
                                }
                              >
                                Review Again
                              </Button>
                              <Button
                                type="button"
                                size="sm"
                                variant="default"
                                className="bg-emerald-600 hover:bg-emerald-700"
                                onClick={() =>
                                  handleMarkCard(card.id, "understood")
                                }
                              >
                                <CheckCircle2 className="h-3.5 w-3.5" />
                                I Know This
                              </Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Prev / Next Navigation */}
          <div className="flex items-center justify-between gap-4">
            <Button
              type="button"
              variant="outline"
              onClick={handlePrev}
              disabled={selectedIndex === 0}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>

            <div className="hidden sm:flex items-center gap-1.5">
              {displayedDeck.slice(0, 12).map((c, idx) => (
                <button
                  key={c.id}
                  type="button"
                  aria-label={`Go to card ${idx + 1}`}
                  onClick={() => emblaApi?.scrollTo(idx)}
                  className={cn(
                    "h-2 rounded-full transition-all cursor-pointer",
                    idx === selectedIndex
                      ? "w-6 bg-[#168BFF]"
                      : reviews[c.id] === "understood"
                      ? "w-2 bg-emerald-500"
                      : reviews[c.id] === "review_again"
                      ? "w-2 bg-amber-500"
                      : "w-2 bg-border"
                  )}
                />
              ))}
            </div>

            <Button type="button" onClick={handleNext}>
              {selectedIndex >= displayedDeck.length - 1
                ? "Finish Deck"
                : "Next"}
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </>
      )}
    </div>
  );
}
