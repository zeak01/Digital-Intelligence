"use client";

import * as React from "react";
import Link from "next/link";
import { ArrowRight, Search, ShieldAlert, CheckCircle2, Clock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SeverityBadge } from "@/components/threats/severity-badge";
import { THREAT_CATEGORIES } from "@/lib/data/intelligence-seed";
import { formatDate } from "@/lib/utils";
import type { ThreatReport, ThreatSeverity } from "@/types/domain";

const SEVERITIES: Array<"All" | ThreatSeverity> = [
  "All",
  "Critical",
  "High",
  "Medium",
  "Low",
  "Informational",
];

export function ThreatExplorer({ threats }: { threats: ThreatReport[] }) {
  const [query, setQuery] = React.useState("");
  const [selectedCategory, setSelectedCategory] = React.useState<string>("All");
  const [selectedSeverity, setSelectedSeverity] = React.useState<
    "All" | ThreatSeverity
  >("All");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return threats.filter((t) => {
      if (selectedCategory !== "All" && t.category !== selectedCategory) {
        return false;
      }
      if (selectedSeverity !== "All" && t.severity !== selectedSeverity) {
        return false;
      }
      if (!q) return true;
      return (
        t.title.toLowerCase().includes(q) ||
        t.summary.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q) ||
        t.affectedTarget.toLowerCase().includes(q)
      );
    });
  }, [threats, query, selectedCategory, selectedSeverity]);

  return (
    <div className="space-y-8">
      {/* Search & Filters */}
      <div className="rounded-2xl border border-border bg-surface-elevated p-5 space-y-4">
        <div className="flex flex-col gap-3 md:flex-row md:items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search threat briefs, technologies, or categories..."
              className="pl-9"
              aria-label="Search cyber threats"
            />
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {SEVERITIES.map((sev) => (
              <Button
                key={sev}
                type="button"
                size="sm"
                variant={selectedSeverity === sev ? "default" : "outline"}
                onClick={() => setSelectedSeverity(sev)}
              >
                {sev}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-border/60">
          <Button
            type="button"
            size="sm"
            variant={selectedCategory === "All" ? "accent" : "ghost"}
            onClick={() => setSelectedCategory("All")}
          >
            All Categories
          </Button>
          {THREAT_CATEGORIES.map((cat) => (
            <Button
              key={cat}
              type="button"
              size="sm"
              variant={selectedCategory === cat ? "accent" : "ghost"}
              onClick={() => setSelectedCategory(cat)}
              className="text-xs"
            >
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Results Count */}
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>
          Showing <strong className="text-foreground">{filtered.length}</strong>{" "}
          of {threats.length} threat intelligence records
        </span>
        {(query || selectedCategory !== "All" || selectedSeverity !== "All") && (
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setQuery("");
              setSelectedCategory("All");
              setSelectedSeverity("All");
            }}
          >
            Reset Filters
          </Button>
        )}
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-10 text-center space-y-2">
          <ShieldAlert className="mx-auto h-8 w-8 text-muted-foreground" />
          <p className="font-semibold text-foreground">
            No threat records match your filters
          </p>
          <p className="text-sm text-muted-foreground">
            Try clearing your search query or selecting &ldquo;All Categories&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((threat) => (
            <Card key={threat.id} className="flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary">{threat.category}</Badge>
                  <SeverityBadge severity={threat.severity} />
                </div>
                <div className="flex items-center gap-2 text-xs">
                  {threat.verificationStatus === "verified" ? (
                    <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-medium">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      Verified Advisory
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-600 dark:text-amber-400 font-medium">
                      <Clock className="h-3.5 w-3.5" />
                      Developing Report
                    </span>
                  )}
                  {threat.isDemonstration && (
                    <Badge variant="info" className="text-[10px]">
                      Educational Brief
                    </Badge>
                  )}
                </div>
                <CardTitle className="line-clamp-2">{threat.title}</CardTitle>
                <CardDescription className="line-clamp-3">
                  {threat.summary}
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                <div>
                  <p className="font-medium text-foreground">
                    {threat.sources[0]?.name ?? "Verified Source"}
                  </p>
                  <p>{formatDate(threat.dateReported)}</p>
                </div>
                <Button size="sm" variant="ghost" asChild>
                  <Link href={`/threats/${threat.slug}`}>
                    Read More
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
