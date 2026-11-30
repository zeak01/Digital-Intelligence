import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  ExternalLink,
  ShieldCheck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { SeverityBadge } from "@/components/threats/severity-badge";
import { getPublishedCourses, getThreatBySlug } from "@/lib/data/repository";
import { formatDate } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const threat = await getThreatBySlug(slug);
  return {
    title: threat ? threat.title : "Threat Brief",
    description: threat?.summary,
  };
}

export default async function ThreatDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [threat, courses] = await Promise.all([
    getThreatBySlug(slug),
    getPublishedCourses(),
  ]);

  if (!threat) {
    notFound();
  }

  const relatedCourses = courses.filter((c) =>
    threat.relatedCourseSlugs.includes(c.slug)
  );

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <Button variant="ghost" size="sm" asChild>
        <Link href="/threats">
          <ArrowLeft className="h-4 w-4" />
          Back to Threat Intelligence Centre
        </Link>
      </Button>

      {threat.isDemonstration && (
        <div className="rounded-xl border border-sky-500/30 bg-sky-500/10 px-4 py-3 text-xs sm:text-sm text-sky-700 dark:text-sky-300">
          <strong>Educational Demonstration Brief:</strong> This record
          summarizes documented cybersecurity patterns for learning and
          awareness, attributed to official guidance sources.
        </div>
      )}

      <div className="space-y-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{threat.category}</Badge>
          <SeverityBadge severity={threat.severity} />
          {threat.verificationStatus === "verified" ? (
            <Badge variant="low">
              <CheckCircle2 className="h-3 w-3" />
              Verified Advisory
            </Badge>
          ) : (
            <Badge variant="medium">
              <Clock className="h-3 w-3" />
              Developing Report
            </Badge>
          )}
        </div>

        <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight">
          {threat.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="h-4 w-4" />
            Reported: {formatDate(threat.dateReported)}
          </span>
          {threat.dateVerified && (
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
              Verified: {formatDate(threat.dateVerified)}
            </span>
          )}
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Threat Overview &amp; Context</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm sm:text-base text-muted-foreground leading-relaxed">
          <p>{threat.description}</p>
          <div className="grid gap-4 sm:grid-cols-2 pt-2">
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-1">
                Affected Technology / Sector
              </p>
              <p className="text-sm text-muted-foreground">
                {threat.affectedTarget}
              </p>
            </div>
            <div className="rounded-xl border border-border bg-surface p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground mb-1">
                Potential Impact
              </p>
              <p className="text-sm text-muted-foreground">
                {threat.potentialImpact}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-amber-500">
              <AlertTriangle className="h-5 w-5" />
              Warning Signs
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {threat.warningSigns.map((sign, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-amber-500 shrink-0" />
                  <span>{sign}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-emerald-500">
              <ShieldCheck className="h-5 w-5" />
              Recommended Protective Measures
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5 text-sm text-muted-foreground">
              {threat.protectiveMeasures.map((measure, i) => (
                <li key={i} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-emerald-500 shrink-0" />
                  <span>{measure}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      {/* Sources */}
      <Card>
        <CardHeader>
          <CardTitle>Verified Source References</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {threat.sources.map((src, idx) => (
            <a
              key={idx}
              href={src.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between rounded-xl border border-border bg-surface p-3.5 text-sm hover:border-[#168BFF] transition-colors"
            >
              <span className="font-medium text-foreground">{src.name}</span>
              <ExternalLink className="h-4 w-4 text-[#168BFF]" />
            </a>
          ))}
        </CardContent>
      </Card>

      {/* Related Courses */}
      {relatedCourses.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Related Learning Academy Courses</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {relatedCourses.map((course) => (
              <Card key={course.id} className="flex items-center justify-between p-5">
                <div>
                  <Badge variant="secondary" className="mb-1.5">
                    {course.difficulty}
                  </Badge>
                  <h3 className="font-semibold text-foreground">
                    {course.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {course.lessonCount} lessons · {course.flashcardCount} flashcards
                  </p>
                </div>
                <Button size="sm" asChild>
                  <Link href={`/academy/${course.slug}`}>
                    Learn
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
