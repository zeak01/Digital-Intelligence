export type UserRole = "public" | "learner" | "editor" | "admin";

export type DifficultyLevel = "Beginner" | "Intermediate" | "Advanced";

export type ThreatSeverity =
  | "Critical"
  | "High"
  | "Medium"
  | "Low"
  | "Informational";

export type ThreatVerificationStatus =
  | "verified"
  | "developing"
  | "unverified";

export type NewsVerificationStatus =
  | "pending"
  | "approved"
  | "rejected";

export interface CourseCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  slug: string;
  title: string;
  summary: string;
  content: string;
  practicalExample: string;
  protectiveTakeaway: string;
  orderIndex: number;
  estimatedMinutes: number;
}

export interface Flashcard {
  id: string;
  courseId: string;
  courseTitle?: string;
  question: string;
  answer: string;
  practicalExample: string;
  protectiveRecommendation: string;
  iconName: string;
  orderIndex: number;
}

export interface QuizOption {
  id: string;
  label: string;
}

export interface QuizQuestion {
  id: string;
  quizId: string;
  prompt: string;
  options: QuizOption[];
  explanation: string;
  orderIndex: number;
}

export interface QuizQuestionWithAnswer extends QuizQuestion {
  correctOptionId: string;
}

export interface Quiz {
  id: string;
  courseId: string;
  title: string;
  description: string;
  timeLimitSeconds: number;
  passingScorePercent: number;
  questions: QuizQuestion[];
}

export interface Course {
  id: string;
  slug: string;
  title: string;
  description: string;
  categoryId: string;
  categoryName: string;
  difficulty: DifficultyLevel;
  estimatedMinutes: number;
  thumbnailAccent: string;
  iconName: string;
  learningObjectives: string[];
  lessonCount: number;
  flashcardCount: number;
  quizAvailable: boolean;
  status: "published" | "draft" | "archived";
  createdAt: string;
  updatedAt: string;
}

export interface ThreatSourceRef {
  name: string;
  url: string;
  publishedAt: string;
}

export interface ThreatReport {
  id: string;
  slug: string;
  title: string;
  category: string;
  severity: ThreatSeverity;
  verificationStatus: ThreatVerificationStatus;
  summary: string;
  description: string;
  dateReported: string;
  dateVerified: string | null;
  affectedTarget: string;
  potentialImpact: string;
  warningSigns: string[];
  protectiveMeasures: string[];
  sources: ThreatSourceRef[];
  relatedCourseSlugs: string[];
  isPublished: boolean;
  isDemonstration: boolean;
}

export interface NewsArticle {
  id: string;
  slug: string;
  headline: string;
  summary: string;
  content: string;
  sourceName: string;
  sourceUrl: string;
  category: string;
  publishedAt: string;
  retrievedAt: string;
  verificationStatus: NewsVerificationStatus;
  isDemonstration: boolean;
}

export interface GlossaryTerm {
  id: string;
  slug: string;
  term: string;
  simpleDefinition: string;
  detailedExplanation: string;
  practicalExample: string;
  relatedTerms: string[];
  relatedCourseSlugs: string[];
  category: string;
}

export interface AchievementBadge {
  id: string;
  slug: string;
  name: string;
  description: string;
  iconName: string;
  xpReward: number;
  criteria: string;
}

export interface UserProfile {
  id: string;
  email: string;
  fullName: string;
  role: UserRole;
  xp: number;
  level: number;
  streakDays: number;
  avatarUrl?: string;
  isSuspended?: boolean;
  createdAt: string;
}

export interface LearnerProgressSummary {
  enrolledCourseSlugs: string[];
  completedLessonIds: string[];
  flashcardReviews: Record<string, "understood" | "review_again">;
  quizAttempts: {
    id: string;
    courseSlug: string;
    courseTitle: string;
    scorePercent: number;
    correctCount: number;
    totalCount: number;
    completedAt: string;
  }[];
  earnedBadgeSlugs: string[];
  weeklyActivity: {
    day: string;
    xpEarned: number;
    lessonsCompleted: number;
    flashcardsReviewed: number;
  }[];
}
