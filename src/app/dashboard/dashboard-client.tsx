"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Flame,
  LayoutDashboard,
  Target,
  Trophy,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { formatDate } from "@/lib/utils";
import type {
  AchievementBadge,
  Course,
  LearnerProgressSummary,
  UserProfile,
} from "@/types/domain";

export function DashboardClient({
  user,
  progress,
  courses,
  achievements,
}: {
  user: UserProfile;
  progress: LearnerProgressSummary;
  courses: Course[];
  achievements: AchievementBadge[];
}) {
  const enrolledCourses = courses.filter((c) =>
    progress.enrolledCourseSlugs.includes(c.slug)
  );
  const recommendedCourses = courses
    .filter((c) => !progress.enrolledCourseSlugs.includes(c.slug))
    .slice(0, 3);

  const avgQuizScore =
    progress.quizAttempts.length > 0
      ? Math.round(
          progress.quizAttempts.reduce((sum, a) => sum + a.scorePercent, 0) /
            progress.quizAttempts.length
        )
      : 0;

  const flashcardUnderstood = Object.values(progress.flashcardReviews).filter(
    (s) => s === "understood"
  ).length;

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      {/* Welcome Header */}
      <div className="flex flex-col gap-4 rounded-3xl border border-border bg-gradient-to-r from-[#071426] via-[#0B1F38] to-[#0f294a] p-6 sm:p-8 text-white sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#19D3E5]">
            <LayoutDashboard className="h-4 w-4" />
            Personal Learning Dashboard
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            Welcome back, {user.fullName}
          </h1>
          <p className="text-sm text-slate-300">
            {user.email} · Level {user.level} Practitioner · {user.xp} XP
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="rounded-2xl border border-slate-700 bg-[#071426]/80 px-4 py-3 text-center">
            <p className="flex items-center justify-center gap-1 text-xl font-bold text-amber-400">
              <Flame className="h-5 w-5" />
              {user.streakDays}d
            </p>
            <p className="text-[11px] text-slate-400">Learning Streak</p>
          </div>
          <Button asChild>
            <Link href="/academy">Explore Academy</Link>
          </Button>
        </div>
      </div>

      {/* KPI Row */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Enrolled Courses</CardDescription>
            <CardTitle className="text-3xl font-extrabold text-[#168BFF]">
              {enrolledCourses.length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {progress.completedLessonIds.length} lessons completed
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Flashcards Understood</CardDescription>
            <CardTitle className="text-3xl font-extrabold text-[#19D3E5]">
              {flashcardUnderstood}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {Object.keys(progress.flashcardReviews).length} total reviewed
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Quiz Average</CardDescription>
            <CardTitle className="text-3xl font-extrabold text-emerald-500">
              {avgQuizScore}%
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {progress.quizAttempts.length} assessments recorded
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription>Achievement Badges</CardDescription>
            <CardTitle className="text-3xl font-extrabold text-amber-500">
              {progress.earnedBadgeSlugs.length} / {achievements.length}
            </CardTitle>
          </CardHeader>
          <CardContent className="text-xs text-muted-foreground">
            {user.xp} total XP earned
          </CardContent>
        </Card>
      </div>

      {/* Analytics Chart + Enrolled Courses */}
      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Target className="h-5 w-5 text-[#168BFF]" />
              Weekly Learning Activity (XP)
            </CardTitle>
            <CardDescription>
              Daily experience points earned across lessons, flashcards, and
              quizzes.
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[280px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={progress.weeklyActivity}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="day" fontSize={12} />
                <YAxis fontSize={12} />
                <Tooltip />
                <Bar
                  dataKey="xpEarned"
                  name="XP Earned"
                  fill="#168BFF"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BookOpen className="h-5 w-5 text-[#19D3E5]" />
              Courses In Progress
            </CardTitle>
            <CardDescription>
              Resume right where you left off.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {enrolledCourses.map((course) => {
              const completedInCourse = progress.completedLessonIds.filter(
                (lid) => lid.startsWith(course.id)
              ).length;
              const pct =
                course.lessonCount > 0
                  ? Math.round((completedInCourse / course.lessonCount) * 100)
                  : 0;
              return (
                <div
                  key={course.id}
                  className="rounded-xl border border-border bg-surface p-4 space-y-2.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="font-semibold text-sm text-foreground">
                      {course.title}
                    </p>
                    <Badge variant="secondary">{pct}%</Badge>
                  </div>
                  <Progress value={pct} />
                  <div className="flex items-center justify-between pt-1">
                    <span className="text-xs text-muted-foreground">
                      {completedInCourse}/{course.lessonCount} lessons
                    </span>
                    <Button size="sm" variant="ghost" asChild>
                      <Link href={`/academy/${course.slug}`}>
                        Resume
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Link>
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>

      {/* Achievements & Quiz History */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5 text-amber-500" />
              Achievement Badges
            </CardTitle>
            <CardDescription>
              Earn badges by completing defensive courses and assessments.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-3 sm:grid-cols-2">
            {achievements.map((badge) => {
              const earned = progress.earnedBadgeSlugs.includes(badge.slug);
              return (
                <div
                  key={badge.id}
                  className={`rounded-xl border p-4 space-y-1.5 ${
                    earned
                      ? "border-[#168BFF]/40 bg-[#168BFF]/5"
                      : "border-border bg-surface/50 opacity-65"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-semibold text-sm text-foreground flex items-center gap-1.5">
                      <Award
                        className={`h-4 w-4 ${
                          earned ? "text-[#168BFF]" : "text-muted-foreground"
                        }`}
                      />
                      {badge.name}
                    </span>
                    <Badge variant={earned ? "cyan" : "secondary"}>
                      +{badge.xpReward} XP
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {badge.description}
                  </p>
                </div>
              );
            })}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-emerald-500" />
              Recent Quiz Attempts
            </CardTitle>
            <CardDescription>
              Your recorded cybersecurity knowledge assessment results.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {progress.quizAttempts.length === 0 ? (
              <p className="text-sm text-muted-foreground">
                No quiz attempts recorded yet. Visit any course to take its
                assessment!
              </p>
            ) : (
              progress.quizAttempts.map((attempt) => (
                <div
                  key={attempt.id}
                  className="flex items-center justify-between rounded-xl border border-border bg-surface p-4"
                >
                  <div>
                    <p className="font-semibold text-sm text-foreground">
                      {attempt.courseTitle}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(attempt.completedAt)} · {attempt.correctCount}/
                      {attempt.totalCount} correct
                    </p>
                  </div>
                  <Badge variant={attempt.scorePercent >= 70 ? "low" : "medium"}>
                    {attempt.scorePercent}%
                  </Badge>
                </div>
              ))
            )}

            {recommendedCourses.length > 0 && (
              <div className="pt-4 border-t border-border/60 space-y-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Recommended Next Courses
                </p>
                <div className="flex flex-wrap gap-2">
                  {recommendedCourses.map((c) => (
                    <Button key={c.id} size="sm" variant="outline" asChild>
                      <Link href={`/academy/${c.slug}`}>{c.title}</Link>
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
