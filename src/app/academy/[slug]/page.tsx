import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  Clock,
  Layers,
  Lightbulb,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { FlashcardCarousel } from "@/components/flashcards/flashcard-carousel";
import { QuizClient } from "@/components/academy/quiz-client";
import { getCourseBySlug } from "@/lib/data/repository";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = await getCourseBySlug(slug);
  return {
    title: data ? data.course.title : "Course Details",
    description: data?.course.description,
  };
}

export default async function CourseDetailPage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ tab?: string }>;
}) {
  const { slug } = await params;
  const { tab } = await searchParams;
  const data = await getCourseBySlug(slug);

  if (!data) {
    notFound();
  }

  const { course, lessons, flashcards, quiz } = data;
  const defaultTab =
    tab === "flashcards" || tab === "quiz" ? tab : "lessons";

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/academy">
          <ArrowLeft className="h-4 w-4" />
          Back to Learning Academy
        </Link>
      </Button>

      {/* Course Header */}
      <div className="rounded-3xl border border-border bg-surface-elevated overflow-hidden">
        <div
          className={`h-2.5 w-full bg-gradient-to-r ${course.thumbnailAccent}`}
        />
        <div className="p-6 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="default">{course.categoryName}</Badge>
            <Badge variant="secondary">{course.difficulty}</Badge>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3.5 w-3.5" />
              {course.estimatedMinutes} mins estimated
            </span>
          </div>

          <div className="space-y-2">
            <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
              {course.title}
            </h1>
            <p className="max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
              {course.description}
            </p>
          </div>

          {course.learningObjectives.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface p-4 sm:p-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-3">
                Learning Objectives
              </p>
              <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3 text-xs sm:text-sm text-muted-foreground">
                {course.learningObjectives.map((obj, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 text-[#19D3E5] shrink-0 mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>

      {/* Course Interactive Tabs */}
      <Tabs defaultValue={defaultTab} className="space-y-6">
        <TabsList>
          <TabsTrigger value="lessons" className="gap-2">
            <BookOpen className="h-4 w-4" />
            Lessons ({lessons.length})
          </TabsTrigger>
          <TabsTrigger value="flashcards" className="gap-2">
            <Layers className="h-4 w-4" />
            Flashcards ({flashcards.length})
          </TabsTrigger>
          <TabsTrigger value="quiz" className="gap-2">
            <CheckCircle2 className="h-4 w-4" />
            Knowledge Quiz
          </TabsTrigger>
        </TabsList>

        <TabsContent value="lessons" className="space-y-6">
          {lessons.map((lesson) => (
            <Card key={lesson.id}>
              <CardHeader className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <Badge variant="cyan">Lesson {lesson.orderIndex}</Badge>
                  <span className="text-xs text-muted-foreground">
                    {lesson.estimatedMinutes} min read
                  </span>
                </div>
                <CardTitle className="text-xl">{lesson.title}</CardTitle>
                <CardDescription>{lesson.summary}</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                  {lesson.content}
                </p>

                <div className="grid gap-4 md:grid-cols-2 pt-2">
                  <div className="rounded-xl border border-border bg-surface p-4 space-y-1.5">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-500">
                      <Lightbulb className="h-4 w-4" />
                      Practical Everyday Example
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {lesson.practicalExample}
                    </p>
                  </div>

                  <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4 space-y-1.5">
                    <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-500">
                      <ShieldCheck className="h-4 w-4" />
                      Protective Takeaway
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {lesson.protectiveTakeaway}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="flashcards">
          <Card>
            <CardHeader>
              <CardTitle>Interactive Study Flashcards</CardTitle>
              <CardDescription>
                Flip each card to review practical examples and defensive
                actions. Mark cards you understand or flag them for revision.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <FlashcardCarousel cards={flashcards} />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="quiz">
          {quiz ? (
            <div className="space-y-4">
              <div>
                <h2 className="text-xl font-bold">{quiz.title}</h2>
                <p className="text-sm text-muted-foreground">
                  {quiz.description}
                </p>
              </div>
              <QuizClient quiz={quiz} courseSlug={course.slug} />
            </div>
          ) : (
            <Card className="p-8 text-center">
              <p className="text-sm text-muted-foreground">
                Assessment coming soon for this course.
              </p>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
