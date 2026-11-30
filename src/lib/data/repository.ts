import { cookies } from "next/headers";
import { createServerSupabaseClient } from "@/lib/supabase/server";
import { COURSES_SEED, LESSONS_SEED, COURSE_CATEGORIES } from "./courses-seed";
import { FLASHCARDS_SEED } from "./flashcards-seed";
import { QUIZZES_SEED, type ServerQuiz } from "./quizzes-seed";
import {
  ACHIEVEMENTS_SEED,
  GLOSSARY_SEED,
  NEWS_SEED,
  THREATS_SEED,
} from "./intelligence-seed";
import type {
  Course,
  Flashcard,
  GlossaryTerm,
  LearnerProgressSummary,
  Lesson,
  NewsArticle,
  Quiz,
  ThreatReport,
  UserProfile,
} from "@/types/domain";

// Mutable runtime store for development/demo mode (persisted in server memory during runtime + cookies for user progress)
const runtimeStore = {
  courses: [...COURSES_SEED],
  lessons: [...LESSONS_SEED],
  flashcards: [...FLASHCARDS_SEED],
  threats: [...THREATS_SEED],
  news: [...NEWS_SEED],
  glossary: [...GLOSSARY_SEED],
  newsletterSubscribers: new Set<string>(),
  demoUsers: [
    {
      id: "demo-learner-001",
      email: "learner@digitalintelligence.edu",
      fullName: "Alex Morgan",
      role: "learner" as const,
      xp: 480,
      level: 3,
      streakDays: 5,
      isSuspended: false,
      createdAt: "2026-10-15T09:00:00Z",
    },
    {
      id: "demo-editor-001",
      email: "editor@digitalintelligence.edu",
      fullName: "Dr. Elena Vance",
      role: "editor" as const,
      xp: 1240,
      level: 6,
      streakDays: 12,
      isSuspended: false,
      createdAt: "2026-09-01T09:00:00Z",
    },
    {
      id: "demo-admin-001",
      email: "admin@digitalintelligence.edu",
      fullName: "Marcus Sterling",
      role: "admin" as const,
      xp: 2100,
      level: 9,
      streakDays: 21,
      isSuspended: false,
      createdAt: "2026-08-01T09:00:00Z",
    },
  ] as UserProfile[],
};

export const PROGRESS_COOKIE = "di_learner_progress";

const DEFAULT_DEMO_PROGRESS: LearnerProgressSummary = {
  enrolledCourseSlugs: [
    "cybersecurity-fundamentals",
    "phishing-and-social-engineering",
    "cloud-security",
  ],
  completedLessonIds: [
    "course-01-lesson-1",
    "course-01-lesson-2",
    "course-03-lesson-1",
  ],
  flashcardReviews: {
    "course-01-fc-1": "understood",
    "course-01-fc-2": "understood",
    "course-01-fc-3": "review_again",
    "course-03-fc-1": "understood",
  },
  quizAttempts: [
    {
      id: "attempt-demo-1",
      courseSlug: "cybersecurity-fundamentals",
      courseTitle: "Cybersecurity Fundamentals",
      scorePercent: 80,
      correctCount: 4,
      totalCount: 5,
      completedAt: "2026-10-18T14:20:00Z",
    },
  ],
  earnedBadgeSlugs: ["cyber-beginner", "threat-intelligence-explorer"],
  weeklyActivity: [
    { day: "Mon", xpEarned: 60, lessonsCompleted: 1, flashcardsReviewed: 8 },
    { day: "Tue", xpEarned: 45, lessonsCompleted: 0, flashcardsReviewed: 10 },
    { day: "Wed", xpEarned: 90, lessonsCompleted: 1, flashcardsReviewed: 12 },
    { day: "Thu", xpEarned: 30, lessonsCompleted: 0, flashcardsReviewed: 6 },
    { day: "Fri", xpEarned: 110, lessonsCompleted: 1, flashcardsReviewed: 14 },
    { day: "Sat", xpEarned: 75, lessonsCompleted: 1, flashcardsReviewed: 9 },
    { day: "Sun", xpEarned: 70, lessonsCompleted: 0, flashcardsReviewed: 11 },
  ],
};

export async function getPublishedCourses(): Promise<Course[]> {
  try {
    const supabase = await createServerSupabaseClient();
    if (supabase) {
      const { data, error } = await supabase
        .from("courses")
        .select("*, course_categories(name)")
        .eq("status", "published")
        .order("created_at", { ascending: true });

      if (!error && data && data.length > 0) {
        return data.map((row) => ({
          id: row.id,
          slug: row.slug,
          title: row.title,
          description: row.description,
          categoryId: row.category_id,
          categoryName:
            (row.course_categories as { name?: string } | null)?.name ??
            "Cybersecurity",
          difficulty: row.difficulty,
          estimatedMinutes: row.estimated_minutes,
          thumbnailAccent: row.thumbnail_accent,
          iconName: row.icon_name,
          learningObjectives: Array.isArray(row.learning_objectives)
            ? row.learning_objectives
            : [],
          lessonCount: 3,
          flashcardCount: 10,
          quizAvailable: true,
          status: row.status,
          createdAt: row.created_at,
          updatedAt: row.updated_at,
        }));
      }
    }
  } catch {
    // Fall back to built-in educational seed courses if Supabase is unavailable
  }

  return runtimeStore.courses
    .filter((c) => c.status === "published")
    .map((c) => ({
      ...c,
      lessonCount: runtimeStore.lessons.filter((l) => l.courseId === c.id).length,
      flashcardCount: runtimeStore.flashcards.filter((f) => f.courseId === c.id)
        .length,
    }));
}

export async function getAllCoursesForAdmin(): Promise<Course[]> {
  return runtimeStore.courses.map((c) => ({
    ...c,
    lessonCount: runtimeStore.lessons.filter((l) => l.courseId === c.id).length,
    flashcardCount: runtimeStore.flashcards.filter((f) => f.courseId === c.id)
      .length,
  }));
}

export async function getCourseBySlug(slug: string): Promise<{
  course: Course;
  lessons: Lesson[];
  flashcards: Flashcard[];
  quiz: Quiz | null;
} | null> {
  const courses = await getPublishedCourses();
  const course = courses.find((c) => c.slug === slug);
  if (!course) return null;

  const lessons = runtimeStore.lessons
    .filter((l) => l.courseId === course.id)
    .sort((a, b) => a.orderIndex - b.orderIndex);

  const flashcards = runtimeStore.flashcards
    .filter((f) => f.courseId === course.id)
    .sort((a, b) => a.orderIndex - b.orderIndex);

  const serverQuiz = QUIZZES_SEED.find((q) => q.courseId === course.id);
  const quiz: Quiz | null = serverQuiz
    ? {
        id: serverQuiz.id,
        courseId: serverQuiz.courseId,
        title: serverQuiz.title,
        description: serverQuiz.description,
        timeLimitSeconds: serverQuiz.timeLimitSeconds,
        passingScorePercent: serverQuiz.passingScorePercent,
        // Strip correctOptionId so answers are never sent to the browser before submission
        questions: serverQuiz.questions.map((q) => ({
          id: q.id,
          quizId: q.quizId,
          prompt: q.prompt,
          options: q.options,
          explanation: "",
          orderIndex: q.orderIndex,
        })),
      }
    : null;

  return { course, lessons, flashcards, quiz };
}

export function getServerQuizByCourseSlug(courseSlug: string): ServerQuiz | null {
  const course = runtimeStore.courses.find((c) => c.slug === courseSlug);
  if (!course) return null;
  return QUIZZES_SEED.find((q) => q.courseId === course.id) ?? null;
}

export async function getAllFlashcards(): Promise<Flashcard[]> {
  return runtimeStore.flashcards;
}

export async function getPublishedThreats(): Promise<ThreatReport[]> {
  return runtimeStore.threats
    .filter((t) => t.isPublished)
    .sort(
      (a, b) =>
        new Date(b.dateReported).getTime() - new Date(a.dateReported).getTime()
    );
}

export async function getAllThreatsForAdmin(): Promise<ThreatReport[]> {
  return [...runtimeStore.threats].sort(
    (a, b) =>
      new Date(b.dateReported).getTime() - new Date(a.dateReported).getTime()
  );
}

export async function getThreatBySlug(slug: string): Promise<ThreatReport | null> {
  return runtimeStore.threats.find((t) => t.slug === slug && t.isPublished) ?? null;
}

export async function getApprovedNews(): Promise<NewsArticle[]> {
  return runtimeStore.news
    .filter((n) => n.verificationStatus === "approved")
    .sort(
      (a, b) =>
        new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime()
    );
}

export async function getAllNewsForAdmin(): Promise<NewsArticle[]> {
  return [...runtimeStore.news].sort(
    (a, b) =>
      new Date(b.retrievedAt).getTime() - new Date(a.retrievedAt).getTime()
  );
}

export async function getGlossaryTerms(): Promise<GlossaryTerm[]> {
  return [...runtimeStore.glossary].sort((a, b) => a.term.localeCompare(b.term));
}

export function getAchievements() {
  return ACHIEVEMENTS_SEED;
}

export function getCourseCategories() {
  return COURSE_CATEGORIES;
}

export async function getLearnerProgress(
  userId?: string
): Promise<LearnerProgressSummary> {
  if (!userId) {
    return {
      enrolledCourseSlugs: [],
      completedLessonIds: [],
      flashcardReviews: {},
      quizAttempts: [],
      earnedBadgeSlugs: [],
      weeklyActivity: DEFAULT_DEMO_PROGRESS.weeklyActivity.map((d) => ({
        ...d,
        xpEarned: 0,
        lessonsCompleted: 0,
        flashcardsReviewed: 0,
      })),
    };
  }

  const cookieStore = await cookies();
  const raw = cookieStore.get(PROGRESS_COOKIE)?.value;
  if (raw) {
    try {
      return JSON.parse(raw) as LearnerProgressSummary;
    } catch {
      // Fallback to default demo progress
    }
  }
  return DEFAULT_DEMO_PROGRESS;
}

// Admin & Ingestion Mutations (Runtime Store + Supabase when configured)
export function createCourseInStore(input: {
  title: string;
  description: string;
  categoryName: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  estimatedMinutes: number;
  status: "draft" | "published" | "archived";
}): Course {
  const slug = input.title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
  const newCourse: Course = {
    id: `course-${Date.now()}`,
    slug: `${slug}-${Math.floor(Math.random() * 1000)}`,
    title: input.title,
    description: input.description,
    categoryId: "cat-foundations",
    categoryName: input.categoryName,
    difficulty: input.difficulty,
    estimatedMinutes: input.estimatedMinutes,
    thumbnailAccent: "from-[#168BFF] to-[#19D3E5]",
    iconName: "ShieldCheck",
    learningObjectives: [
      `Understand key concepts of ${input.title}.`,
      "Apply practical defensive controls.",
    ],
    lessonCount: 0,
    flashcardCount: 0,
    quizAvailable: false,
    status: input.status,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  runtimeStore.courses.unshift(newCourse);
  return newCourse;
}

export function updateCourseStatusInStore(
  courseId: string,
  status: "draft" | "published" | "archived"
): Course | null {
  const course = runtimeStore.courses.find((c) => c.id === courseId);
  if (!course) return null;
  course.status = status;
  course.updatedAt = new Date().toISOString();
  return course;
}

export function createFlashcardInStore(input: {
  courseId: string;
  question: string;
  answer: string;
  practicalExample: string;
  protectiveRecommendation: string;
}): Flashcard {
  const course = runtimeStore.courses.find((c) => c.id === input.courseId);
  const card: Flashcard = {
    id: `fc-${Date.now()}`,
    courseId: input.courseId,
    courseTitle: course?.title ?? "General",
    question: input.question,
    answer: input.answer,
    practicalExample: input.practicalExample,
    protectiveRecommendation: input.protectiveRecommendation,
    iconName: "Sparkles",
    orderIndex: runtimeStore.flashcards.length + 1,
  };
  runtimeStore.flashcards.unshift(card);
  return card;
}

export function deleteFlashcardInStore(flashcardId: string): boolean {
  const idx = runtimeStore.flashcards.findIndex((f) => f.id === flashcardId);
  if (idx === -1) return false;
  runtimeStore.flashcards.splice(idx, 1);
  return true;
}

export function createThreatInStore(input: {
  title: string;
  category: string;
  severity: ThreatReport["severity"];
  verificationStatus: ThreatReport["verificationStatus"];
  summary: string;
  description: string;
  affectedTarget: string;
  potentialImpact: string;
  isPublished: boolean;
}): ThreatReport {
  const slug = input.title
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

  const report: ThreatReport = {
    id: `threat-${Date.now()}`,
    slug: `${slug}-${Math.floor(Math.random() * 1000)}`,
    title: input.title,
    category: input.category,
    severity: input.severity,
    verificationStatus: input.verificationStatus,
    summary: input.summary,
    description: input.description,
    dateReported: new Date().toISOString(),
    dateVerified:
      input.verificationStatus === "verified" ? new Date().toISOString() : null,
    affectedTarget: input.affectedTarget,
    potentialImpact: input.potentialImpact,
    warningSigns: ["Review official vendor and CISA advisories for indicators."],
    protectiveMeasures: ["Apply vendor patches and verify configurations."],
    sources: [
      {
        name: "Digital Intelligence Editorial Team",
        url: "https://www.cisa.gov/",
        publishedAt: new Date().toISOString(),
      },
    ],
    relatedCourseSlugs: ["cyber-threat-intelligence"],
    isPublished: input.isPublished,
    isDemonstration: true,
  };
  runtimeStore.threats.unshift(report);
  return report;
}

export function updateThreatInStore(
  threatId: string,
  patch: Partial<Pick<ThreatReport, "isPublished" | "verificationStatus" | "severity">>
): ThreatReport | null {
  const threat = runtimeStore.threats.find((t) => t.id === threatId);
  if (!threat) return null;
  if (patch.isPublished !== undefined) threat.isPublished = patch.isPublished;
  if (patch.verificationStatus) {
    threat.verificationStatus = patch.verificationStatus;
    if (patch.verificationStatus === "verified" && !threat.dateVerified) {
      threat.dateVerified = new Date().toISOString();
    }
  }
  if (patch.severity) threat.severity = patch.severity;
  return threat;
}

export function updateNewsStatusInStore(
  newsId: string,
  status: "pending" | "approved" | "rejected"
): NewsArticle | null {
  const article = runtimeStore.news.find((n) => n.id === newsId);
  if (!article) return null;
  article.verificationStatus = status;
  return article;
}

export function addIngestedNewsToStore(articles: NewsArticle[]): number {
  const existingUrls = new Set(runtimeStore.news.map((n) => n.sourceUrl));
  const existingHeadlines = new Set(
    runtimeStore.news.map((n) => n.headline.toLowerCase())
  );
  let added = 0;
  for (const item of articles) {
    if (
      !existingUrls.has(item.sourceUrl) &&
      !existingHeadlines.has(item.headline.toLowerCase())
    ) {
      runtimeStore.news.unshift(item);
      existingUrls.add(item.sourceUrl);
      existingHeadlines.add(item.headline.toLowerCase());
      added += 1;
    }
  }
  return added;
}

export function getDemoUsersForAdmin(): UserProfile[] {
  return runtimeStore.demoUsers;
}

export function updateDemoUserInStore(
  userId: string,
  patch: Partial<Pick<UserProfile, "role" | "isSuspended">>
): UserProfile | null {
  const user = runtimeStore.demoUsers.find((u) => u.id === userId);
  if (!user) return null;
  if (patch.role) user.role = patch.role;
  if (patch.isSuspended !== undefined) user.isSuspended = patch.isSuspended;
  return user;
}

export function subscribeNewsletterInStore(email: string): boolean {
  runtimeStore.newsletterSubscribers.add(email.toLowerCase());
  return true;
}
