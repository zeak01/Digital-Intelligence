"use client";

import * as React from "react";
import {
  Award,
  CheckCircle2,
  Clock,
  RotateCcw,
  XCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Quiz } from "@/types/domain";

interface QuizResultItem {
  questionId: string;
  prompt: string;
  selectedOptionId: string;
  correctOptionId: string;
  isCorrect: boolean;
  explanation: string;
}

interface QuizSubmissionResponse {
  courseSlug: string;
  scorePercent: number;
  correctCount: number;
  totalCount: number;
  passed: boolean;
  passingScorePercent: number;
  results: QuizResultItem[];
}

export function QuizClient({
  quiz,
  courseSlug,
}: {
  quiz: Quiz;
  courseSlug: string;
}) {
  const [answers, setAnswers] = React.useState<Record<string, string>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const [error, setError] = React.useState<string | null>(null);
  const [submission, setSubmission] =
    React.useState<QuizSubmissionResponse | null>(null);
  const [timerEnabled, setTimerEnabled] = React.useState(false);
  const [secondsLeft, setSecondsLeft] = React.useState(quiz.timeLimitSeconds);

  React.useEffect(() => {
    if (!timerEnabled || submission) return;
    if (secondsLeft <= 0) return;

    const timer = setInterval(() => {
      setSecondsLeft((prev) => Math.max(0, prev - 1));
    }, 1000);
    return () => clearInterval(timer);
  }, [timerEnabled, secondsLeft, submission]);

  const answeredCount = Object.keys(answers).length;
  const totalCount = quiz.questions.length;
  const progressPercent =
    totalCount > 0 ? Math.round((answeredCount / totalCount) * 100) : 0;

  const formatTimer = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const rem = secs % 60;
    return `${mins}:${rem.toString().padStart(2, "0")}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const res = await fetch("/api/quiz/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseSlug, answers }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Unable to grade quiz right now.");
        return;
      }
      setSubmission(data as QuizSubmissionResponse);
    } catch {
      setError("Network error while submitting quiz.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setAnswers({});
    setSubmission(null);
    setError(null);
    setSecondsLeft(quiz.timeLimitSeconds);
  };

  if (submission) {
    return (
      <div className="space-y-6">
        <Card className="border-[#168BFF]/40">
          <CardHeader className="text-center space-y-3">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#168BFF]/15 text-[#168BFF]">
              <Award className="h-7 w-7" />
            </div>
            <CardTitle className="text-2xl">
              Assessment Score: {submission.scorePercent}%
            </CardTitle>
            <div className="flex items-center justify-center gap-2">
              <Badge variant={submission.passed ? "low" : "medium"}>
                {submission.passed ? "Passed" : "Needs Review"}
              </Badge>
              <span className="text-sm text-muted-foreground">
                {submission.correctCount} of {submission.totalCount} correct
                (Passing: {submission.passingScorePercent}%)
              </span>
            </div>
          </CardHeader>
          <CardContent className="flex justify-center">
            <Button type="button" variant="outline" onClick={handleReset}>
              <RotateCcw className="h-4 w-4" />
              Retake Assessment
            </Button>
          </CardContent>
        </Card>

        <div className="space-y-4">
          {submission.results.map((item, idx) => (
            <Card
              key={item.questionId}
              className={cn(
                item.isCorrect
                  ? "border-emerald-500/30"
                  : "border-red-500/30"
              )}
            >
              <CardHeader className="space-y-2">
                <div className="flex items-start justify-between gap-3">
                  <CardTitle className="text-base">
                    {idx + 1}. {item.prompt}
                  </CardTitle>
                  {item.isCorrect ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-500 shrink-0" />
                  ) : (
                    <XCircle className="h-5 w-5 text-red-500 shrink-0" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  <strong className="text-foreground">Explanation: </strong>
                  {item.explanation}
                </p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-surface p-4">
        <div className="space-y-1 flex-1 min-w-[200px]">
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>
              Answered {answeredCount} of {totalCount} questions
            </span>
            <span className="font-semibold text-[#168BFF]">
              {progressPercent}%
            </span>
          </div>
          <Progress value={progressPercent} />
        </div>

        <div className="flex items-center gap-3">
          {timerEnabled ? (
            <Badge variant="cyan" className="font-mono text-xs px-3 py-1">
              <Clock className="h-3.5 w-3.5" />
              {formatTimer(secondsLeft)}
            </Badge>
          ) : (
            <Button
              type="button"
              size="sm"
              variant="outline"
              onClick={() => setTimerEnabled(true)}
            >
              <Clock className="h-3.5 w-3.5" />
              Enable 5m Timer
            </Button>
          )}
        </div>
      </div>

      <div className="space-y-5">
        {quiz.questions.map((question, idx) => (
          <Card key={question.id}>
            <CardHeader>
              <CardTitle className="text-base">
                {idx + 1}. {question.prompt}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {question.options.map((option) => {
                const selected = answers[question.id] === option.id;
                return (
                  <label
                    key={option.id}
                    className={cn(
                      "flex items-center gap-3 rounded-xl border p-3.5 text-sm cursor-pointer transition-colors",
                      selected
                        ? "border-[#168BFF] bg-[#168BFF]/10 text-foreground font-medium"
                        : "border-border bg-surface/50 hover:bg-surface"
                    )}
                  >
                    <input
                      type="radio"
                      name={question.id}
                      value={option.id}
                      checked={selected}
                      onChange={() =>
                        setAnswers((prev) => ({
                          ...prev,
                          [question.id]: option.id,
                        }))
                      }
                      className="h-4 w-4 accent-[#168BFF]"
                    />
                    <span>{option.label}</span>
                  </label>
                );
              })}
            </CardContent>
          </Card>
        ))}
      </div>

      {error && (
        <p className="text-sm text-red-500 font-medium">{error}</p>
      )}

      <div className="flex items-center justify-between pt-2">
        <span className="text-xs text-muted-foreground">
          Passing score: {quiz.passingScorePercent}%
        </span>
        <Button
          type="submit"
          size="lg"
          disabled={submitting || answeredCount === 0}
        >
          {submitting ? "Grading Assessment..." : "Submit Assessment"}
        </Button>
      </div>
    </form>
  );
}
