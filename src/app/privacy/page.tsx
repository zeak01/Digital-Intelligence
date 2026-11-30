import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Digital Intelligence privacy and data minimization policy.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground">
        Last updated: November 2026
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">1. Data Minimization</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Digital Intelligence collects only the minimum account and learning
          progress information required to deliver personalized courses,
          flashcard tracking, and knowledge assessments.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">2. Authentication &amp; Cookies</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Authentication sessions use secure, HTTP-only cookies managed via
          Supabase Authentication (or local development session cookies when
          running without external credentials). We never store plaintext
          passwords.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">3. Row Level Security</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Learner records, quiz attempts, and flashcard mastery data are
          protected by PostgreSQL Row Level Security policies so learners can
          only access and modify their own records.
        </p>
      </section>
    </div>
  );
}
