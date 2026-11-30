"use client";

import * as React from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, BookOpen, Lightbulb, Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import type { GlossaryTerm } from "@/types/domain";

export function GlossaryClient({ terms }: { terms: GlossaryTerm[] }) {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = React.useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = React.useState("All");

  React.useEffect(() => {
    const q = searchParams.get("q");
    if (q !== null) setQuery(q);
  }, [searchParams]);

  const categories = React.useMemo(() => {
    const set = new Set(terms.map((t) => t.category));
    return ["All", ...Array.from(set).sort()];
  }, [terms]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return terms.filter((t) => {
      if (selectedCategory !== "All" && t.category !== selectedCategory) {
        return false;
      }
      if (!q) return true;
      return (
        t.term.toLowerCase().includes(q) ||
        t.simpleDefinition.toLowerCase().includes(q) ||
        t.detailedExplanation.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q)
      );
    });
  }, [terms, query, selectedCategory]);

  return (
    <div className="space-y-8">
      <div className="rounded-2xl border border-border bg-surface-elevated p-5 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search cybersecurity terms (e.g., Ransomware, SIEM, Zero-Day, Encryption)..."
            className="pl-9"
            aria-label="Search glossary terms"
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? "bg-[#168BFF] text-white"
                  : "bg-surface text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <p className="text-sm text-muted-foreground">
        Showing <strong className="text-foreground">{filtered.length}</strong> of{" "}
        {terms.length} glossary entries
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((entry) => (
          <Card key={entry.id} id={entry.slug} className="flex flex-col justify-between">
            <CardHeader className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <CardTitle className="text-xl text-[#168BFF]">
                  {entry.term}
                </CardTitle>
                <Badge variant="secondary">{entry.category}</Badge>
              </div>
              <CardDescription className="font-medium text-foreground">
                {entry.simpleDefinition}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground leading-relaxed">
                {entry.detailedExplanation}
              </p>

              <div className="rounded-xl border border-border bg-surface p-3.5">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-amber-500 mb-1">
                  <Lightbulb className="h-3.5 w-3.5" />
                  Practical Example
                </p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {entry.practicalExample}
                </p>
              </div>

              {entry.relatedTerms.length > 0 && (
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="text-xs text-muted-foreground mr-1">
                    Related:
                  </span>
                  {entry.relatedTerms.map((rt) => (
                    <Badge key={rt} variant="cyan" className="text-[11px]">
                      {rt}
                    </Badge>
                  ))}
                </div>
              )}

              {entry.relatedCourseSlugs.length > 0 && (
                <div className="pt-2 border-t border-border/60 flex flex-wrap gap-3">
                  {entry.relatedCourseSlugs.map((courseSlug) => (
                    <Link
                      key={courseSlug}
                      href={`/academy/${courseSlug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#168BFF] hover:underline"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      Study Related Course
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
