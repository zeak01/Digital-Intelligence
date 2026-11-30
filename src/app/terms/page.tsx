import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Digital Intelligence terms of service and educational disclaimer.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      <h1 className="text-3xl font-extrabold tracking-tight">
        Terms of Service
      </h1>
      <p className="text-sm text-muted-foreground">
        Last updated: November 2026
      </p>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">1. Educational Purpose Only</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          All courses, flashcards, quizzes, glossary definitions, and threat
          intelligence summaries on Digital Intelligence are provided strictly
          for defensive cybersecurity education and public awareness.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">2. Acceptable Use</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Users agree not to misuse platform resources, attempt unauthorized
          access, bypass rate limits, or repurpose educational concepts for
          harmful or unauthorized activities.
        </p>
      </section>

      <section className="space-y-2">
        <h2 className="text-xl font-bold">3. Demonstration Content</h2>
        <p className="text-sm text-muted-foreground leading-relaxed">
          Sample threat and news records marked as demonstration or educational
          briefs illustrate common defensive patterns and do not constitute live
          incident alerts.
        </p>
      </section>
    </div>
  );
}
