import Link from "next/link";
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
  Newspaper,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { HeroIllustration } from "@/components/home/hero-illustration";
import { NewsletterSection } from "@/components/home/newsletter-section";
import { FlashcardCarousel } from "@/components/flashcards/flashcard-carousel";
import { SeverityBadge } from "@/components/threats/severity-badge";
import { formatDate } from "@/lib/utils";
import {
  getAllFlashcards,
  getApprovedNews,
  getPublishedCourses,
  getPublishedThreats,
} from "@/lib/data/repository";

export default async function HomePage() {
  const [threats, news, courses, allFlashcards] = await Promise.all([
    getPublishedThreats(),
    getApprovedNews(),
    getPublishedCourses(),
    getAllFlashcards(),
  ]);

  const featuredThreats = threats.slice(0, 3);
  const latestNews = news.slice(0, 3);
  const featuredCourses = courses.slice(0, 4);
  const previewCards = allFlashcards.slice(0, 5);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-border bg-gradient-to-b from-[#071426] via-[#0B1F38] to-[#071426] text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:items-center lg:py-24 lg:px-8">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#19D3E5]/30 bg-[#19D3E5]/10 px-3.5 py-1.5 text-xs font-semibold text-[#19D3E5]">
              <ShieldCheck className="h-4 w-4" />
              Stay Informed. Think Secure. Protect Your Digital World.
            </div>

            <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.25rem] lg:leading-[1.12]">
              Understand Today&apos;s Cyber Threats.{" "}
              <span className="bg-gradient-to-r from-[#168BFF] to-[#19D3E5] bg-clip-text text-transparent">
                Secure Tomorrow&apos;s Digital World.
              </span>
            </h1>

            <p className="max-w-2xl text-base text-slate-300 sm:text-lg leading-relaxed">
              Explore emerging cyber threats, learn practical digital security
              skills and develop the knowledge to protect yourself, your
              organisation and your digital environment.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Button size="lg" asChild>
                <Link href="/academy">
                  Start Learning
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                asChild
                className="border-slate-600 bg-white/5 text-white hover:bg-white/10"
              >
                <Link href="/threats">Explore Cyber Threats</Link>
              </Button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-slate-800/80 max-w-lg text-xs sm:text-sm">
              <div>
                <p className="font-bold text-white text-lg sm:text-xl">
                  {courses.length}
                </p>
                <p className="text-slate-400">Structured Courses</p>
              </div>
              <div>
                <p className="font-bold text-white text-lg sm:text-xl">
                  {allFlashcards.length}
                </p>
                <p className="text-slate-400">Interactive Flashcards</p>
              </div>
              <div>
                <p className="font-bold text-[#19D3E5] text-lg sm:text-xl">
                  100%
                </p>
                <p className="text-slate-400">Defensive &amp; Verified</p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroIllustration />
          </div>
        </div>
      </section>

      {/* A. Featured Cyber Threats */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#168BFF] mb-2">
              <ShieldAlert className="h-4 w-4" />
              Threat Intelligence Centre
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Featured Cyber Threats
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Verified educational threat briefs with warning signs and
              protective actions.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/threats">
              View All Threats
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featuredThreats.map((threat) => (
            <Card key={threat.id} className="flex flex-col justify-between">
              <CardHeader className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="secondary">{threat.category}</Badge>
                  <SeverityBadge severity={threat.severity} />
                </div>
                <CardTitle className="line-clamp-2">{threat.title}</CardTitle>
                <CardDescription className="line-clamp-3">
                  {threat.summary}
                </CardDescription>
              </CardHeader>
              <CardFooter className="flex items-center justify-between border-t border-border/60 pt-4 text-xs text-muted-foreground">
                <div>
                  <p className="font-medium text-foreground">
                    {threat.sources[0]?.name ?? "Verified Advisory"}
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
      </section>

      {/* B. Latest Cybersecurity Intelligence */}
      <section className="border-y border-border bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
            <div>
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#19D3E5] mb-2">
                <Newspaper className="h-4 w-4" />
                Intelligence News Centre
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
                Latest Cybersecurity Intelligence
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Curated summaries attributed to CISA, NIST, UK NCSC, CERT-EU,
                and OWASP (marked as demonstration content).
              </p>
            </div>
            <Button variant="outline" asChild>
              <Link href="/news">
                All Intelligence Briefs
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {latestNews.map((item) => (
              <Card key={item.id} className="flex flex-col justify-between">
                <CardHeader className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="cyan">{item.category}</Badge>
                    <span className="text-xs text-muted-foreground">
                      {formatDate(item.publishedAt)}
                    </span>
                  </div>
                  <CardTitle className="text-base">{item.headline}</CardTitle>
                  <CardDescription className="line-clamp-3">
                    {item.summary}
                  </CardDescription>
                </CardHeader>
                <CardFooter className="flex items-center justify-between border-t border-border/60 pt-4 text-xs">
                  <span className="font-medium text-muted-foreground">
                    {item.sourceName}
                  </span>
                  <a
                    href={item.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#168BFF] hover:underline"
                  >
                    Source
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* C. Explore Learning Academy */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
          <div>
            <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#168BFF] mb-2">
              <BookOpen className="h-4 w-4" />
              Cybersecurity Learning Academy
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Explore Learning Academy
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              12 structured courses with plain-English lessons, practical
              examples, flashcards, and quizzes.
            </p>
          </div>
          <Button variant="outline" asChild>
            <Link href="/academy">
              Browse All 12 Courses
              <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredCourses.map((course) => (
            <Card key={course.id} className="flex flex-col justify-between overflow-hidden">
              <div>
                <div
                  className={`h-2 w-full bg-gradient-to-r ${course.thumbnailAccent}`}
                />
                <CardHeader className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant="secondary">{course.difficulty}</Badge>
                    <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
                      <Clock className="h-3.5 w-3.5" />
                      {course.estimatedMinutes}m
                    </span>
                  </div>
                  <CardTitle className="text-base">{course.title}</CardTitle>
                  <CardDescription className="line-clamp-3 text-xs">
                    {course.description}
                  </CardDescription>
                </CardHeader>
              </div>
              <CardFooter className="flex items-center justify-between border-t border-border/60 pt-4">
                <span className="text-xs text-muted-foreground">
                  {course.lessonCount} lessons · {course.flashcardCount} cards
                </span>
                <Button size="sm" asChild>
                  <Link href={`/academy/${course.slug}`}>Start</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </section>

      {/* D. Interactive Flashcard Preview */}
      <section className="border-y border-border bg-surface/60">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#168BFF]">
              <Layers className="h-4 w-4" />
              Interactive Flashcard System
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Master Key Security Concepts in Minutes
            </h2>
            <p className="text-sm text-muted-foreground">
              Flip cards to inspect real-world examples and defensive actions,
              then track your understanding.
            </p>
          </div>

          <FlashcardCarousel cards={previewCards} compact />

          <div className="mt-8 text-center">
            <Button variant="outline" asChild>
              <Link href="/flashcards">
                Open Full Flashcard Studio (120 Cards)
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* E. Cybersecurity Knowledge Challenge */}
      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-3xl border border-border bg-surface-elevated p-8 sm:p-10 lg:grid-cols-12 lg:items-center shadow-sm">
          <div className="space-y-4 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#168BFF]/30 bg-[#168BFF]/10 px-3 py-1 text-xs font-semibold text-[#168BFF]">
              <Award className="h-3.5 w-3.5" />
              Knowledge Assessment &amp; Gamification
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Test Your Cybersecurity Readiness
            </h2>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              Challenge yourself with scenario-based multiple-choice quizzes
              across all 12 courses. Earn Experience Points (XP), unlock
              achievement badges like <em>Phishing Detective</em> and{" "}
              <em>Network Defender</em>, and build a daily learning streak.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <Button asChild>
                <Link href="/academy/cybersecurity-fundamentals?tab=quiz">
                  Take Fundamentals Quiz
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="/dashboard">View Learning Dashboard</Link>
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 lg:col-span-5">
            {[
              { title: "Immediate Feedback", desc: "Clear defensive explanations after submission" },
              { title: "Timed Mode", desc: "Optional countdown timer for exam readiness" },
              { title: "XP & Levels", desc: "Track progress across lessons and quizzes" },
              { title: "6 Achievement Badges", desc: "Celebrate verified defensive milestones" },
            ].map((feat) => (
              <div
                key={feat.title}
                className="rounded-2xl border border-border bg-surface p-4 space-y-1"
              >
                <CheckCircle2 className="h-4 w-4 text-[#19D3E5]" />
                <p className="text-sm font-semibold text-foreground">
                  {feat.title}
                </p>
                <p className="text-xs text-muted-foreground">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Verified Cybersecurity Guidance & Platform Statistics */}
      <section className="border-t border-border bg-surface/60">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
            <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#19D3E5]">
              <Sparkles className="h-4 w-4" />
              Evidence-Based Cyber Defense
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Why Proactive Security Education Matters
            </h2>
            <p className="text-sm text-muted-foreground">
              Grounded in published guidance from CISA, NIST, and OWASP.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-3xl font-extrabold text-[#168BFF]">
                  3-2-1
                </CardTitle>
                <CardDescription className="font-medium text-foreground">
                  Recommended Backup Strategy
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                CISA &amp; NCSC recommend 3 copies on 2 media types with 1
                offline/immutable copy to neutralize ransomware extortion.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-3xl font-extrabold text-[#19D3E5]">
                  FIDO2
                </CardTitle>
                <CardDescription className="font-medium text-foreground">
                  Phishing-Resistant MFA Standard
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                CISA prioritizes FIDO2/WebAuthn passkeys because they bind logins
                to the exact domain, blocking AiTM phishing proxies.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-3xl font-extrabold text-[#168BFF]">
                  12
                </CardTitle>
                <CardDescription className="font-medium text-foreground">
                  Complete Academy Tracks
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Covering Fundamentals, Phishing, Network, Web/AppSec, Cloud,
                IAM, SOC, Threat Intel, Incident Response, and AI Risks.
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-3xl font-extrabold text-[#19D3E5]">
                  {allFlashcards.length}+
                </CardTitle>
                <CardDescription className="font-medium text-foreground">
                  Dynamic Study Flashcards
                </CardDescription>
              </CardHeader>
              <CardContent className="text-xs text-muted-foreground">
                Paired with 60 scenario-based quiz questions and 16 plain-English
                glossary entries.
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* G. Newsletter Subscription */}
      <NewsletterSection />
    </div>
  );
}
