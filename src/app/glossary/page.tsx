import * as React from "react";
import type { Metadata } from "next";
import { BookOpen } from "lucide-react";
import { getGlossaryTerms } from "@/lib/data/repository";
import { GlossaryClient } from "./glossary-client";

export const metadata: Metadata = {
  title: "Cybersecurity Knowledge Library & Glossary",
  description:
    "Plain-English definitions, practical examples, and related courses for essential cybersecurity terms.",
};

export default async function GlossaryPage() {
  const terms = await getGlossaryTerms();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#19D3E5]/30 bg-[#19D3E5]/10 px-3 py-1 text-xs font-semibold text-[#0d99a8] dark:text-[#19D3E5]">
          <BookOpen className="h-3.5 w-3.5" />
          Knowledge Library &amp; Glossary
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Cybersecurity Dictionary
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
          Clear, plain-English explanations of key cybersecurity concepts,
          defensive controls, and terminology—designed for everyday users,
          students, and practitioners.
        </p>
      </div>

      <React.Suspense
        fallback={
          <div className="rounded-2xl border border-border bg-surface p-8 text-sm text-muted-foreground">
            Loading Knowledge Library...
          </div>
        }
      >
        <GlossaryClient terms={terms} />
      </React.Suspense>
    </div>
  );
}
