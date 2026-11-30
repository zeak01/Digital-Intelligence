import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Clock,
  GraduationCap,
  Layers,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getCourseCategories, getPublishedCourses } from "@/lib/data/repository";

export const metadata: Metadata = {
  title: "Cybersecurity Learning Academy",
  description:
    "Explore 12 structured cybersecurity courses with plain-English lessons, practical examples, flashcards, and quizzes.",
};

export default async function AcademyPage() {
  const [courses, categories] = await Promise.all([
    getPublishedCourses(),
    getCourseCategories(),
  ]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#168BFF]/30 bg-[#168BFF]/10 px-3 py-1 text-xs font-semibold text-[#168BFF]">
          <GraduationCap className="h-3.5 w-3.5" />
          Cybersecurity Learning Academy
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Structured Cybersecurity Courses
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
          Learn practical digital defense across {courses.length} complete
          tracks—from foundational security hygiene to SOC operations, cloud
          security, incident response, and emerging AI risks.
        </p>
      </div>

      {categories.map((category) => {
        const categoryCourses = courses.filter(
          (c) =>
            c.categoryId === category.id || c.categoryName === category.name
        );
        if (categoryCourses.length === 0) return null;

        return (
          <section key={category.id} className="space-y-5">
            <div className="border-b border-border pb-3">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight">
                {category.name}
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {category.description}
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {categoryCourses.map((course) => (
                <Card
                  key={course.id}
                  className="flex flex-col justify-between overflow-hidden"
                >
                  <div>
                    <div
                      className={`h-2 w-full bg-gradient-to-r ${course.thumbnailAccent}`}
                    />
                    <CardHeader className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <Badge variant="secondary">{course.difficulty}</Badge>
                        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                          <Clock className="h-3.5 w-3.5" />
                          {course.estimatedMinutes} mins
                        </span>
                      </div>
                      <CardTitle>{course.title}</CardTitle>
                      <CardDescription className="line-clamp-3">
                        {course.description}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-2 text-xs text-muted-foreground">
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1">
                          <BookOpen className="h-3.5 w-3.5 text-[#168BFF]" />
                          {course.lessonCount} Lessons
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Layers className="h-3.5 w-3.5 text-[#19D3E5]" />
                          {course.flashcardCount} Flashcards
                        </span>
                        {course.quizAvailable && (
                          <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            Quiz
                          </span>
                        )}
                      </div>
                    </CardContent>
                  </div>

                  <CardFooter className="border-t border-border/60 pt-4">
                    <Button asChild className="w-full">
                      <Link href={`/academy/${course.slug}`}>
                        Start Course
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </CardFooter>
                </Card>
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
