import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const registerSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters.")
    .max(80, "Full name must be 80 characters or fewer."),
  email: z.string().email("Please enter a valid email address."),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters.")
    .regex(/[A-Z]/, "Include at least one uppercase letter.")
    .regex(/[0-9]/, "Include at least one number."),
});

export const newsletterSchema = z.object({
  email: z.string().email("Please enter a valid email address."),
});

export const contactSchema = z.object({
  name: z.string().min(2, "Name is required.").max(80),
  email: z.string().email("Valid email is required."),
  subject: z.string().min(4, "Subject is required.").max(120),
  message: z.string().min(15, "Please provide at least 15 characters.").max(2000),
});

export const flashcardReviewSchema = z.object({
  flashcardId: z.string().min(1),
  status: z.enum(["understood", "review_again"]),
});

export const quizSubmissionSchema = z.object({
  courseSlug: z.string().min(1),
  answers: z.record(z.string(), z.string()),
});

export const courseCreateSchema = z.object({
  title: z.string().min(3).max(120),
  description: z.string().min(10).max(1000),
  categoryName: z.string().min(2).max(80),
  difficulty: z.enum(["Beginner", "Intermediate", "Advanced"]),
  estimatedMinutes: z.coerce.number().int().min(5).max(600),
  status: z.enum(["draft", "published", "archived"]).default("published"),
});

export const flashcardCreateSchema = z.object({
  courseId: z.string().min(1),
  question: z.string().min(5).max(400),
  answer: z.string().min(5).max(800),
  practicalExample: z.string().min(5).max(600),
  protectiveRecommendation: z.string().min(5).max(600),
});

export const threatCreateSchema = z.object({
  title: z.string().min(5).max(160),
  category: z.string().min(2).max(80),
  severity: z.enum(["Critical", "High", "Medium", "Low", "Informational"]),
  verificationStatus: z.enum(["verified", "developing", "unverified"]),
  summary: z.string().min(10).max(400),
  description: z.string().min(20).max(3000),
  affectedTarget: z.string().min(2).max(200),
  potentialImpact: z.string().min(5).max(500),
  isPublished: z.boolean().default(true),
});
