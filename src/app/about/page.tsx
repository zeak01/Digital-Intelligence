import type { Metadata } from "next";
import Link from "next/link";
import { Award, BookOpen, Newspaper, Shield, Target } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Digital Intelligence's mission to make cybersecurity education accessible, defensive, and verified.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8 space-y-12">
      <div className="space-y-4">
        <Badge variant="cyan">About Digital Intelligence</Badge>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Empowering Everyone to Navigate the Digital World Safely
        </h1>
        <p className="text-base text-muted-foreground leading-relaxed">
          Digital Intelligence is a public cybersecurity education and threat
          awareness platform built for ordinary internet users, students,
          professionals, small businesses, and aspiring cybersecurity
          practitioners.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <Shield className="h-6 w-6 text-[#168BFF] mb-2" />
            <CardTitle>Threat Intelligence Centre</CardTitle>
            <CardDescription>
              Clear, verified threat briefs that distinguish confirmed
              advisories from developing reports and provide practical
              protective steps.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <BookOpen className="h-6 w-6 text-[#19D3E5] mb-2" />
            <CardTitle>Interactive Learning Academy</CardTitle>
            <CardDescription>
              12 structured courses spanning foundational hygiene, phishing
              defense, cloud security, SOC operations, and emerging AI risks.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Newspaper className="h-6 w-6 text-[#168BFF] mb-2" />
            <CardTitle>Source-Attributed News</CardTitle>
            <CardDescription>
              Curated educational summaries referencing public agencies and
              standards bodies such as CISA, NIST, UK NCSC, CERT-EU, and OWASP.
            </CardDescription>
          </CardHeader>
        </Card>

        <Card>
          <CardHeader>
            <Award className="h-6 w-6 text-[#19D3E5] mb-2" />
            <CardTitle>Flashcards &amp; Assessments</CardTitle>
            <CardDescription>
              Spaced-recall flashcards and scenario-based quizzes designed to
              reinforce defensive decision-making.
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8 space-y-3">
        <div className="flex items-center gap-2 font-bold text-foreground">
          <Target className="h-5 w-5 text-[#168BFF]" />
          Educational &amp; Defensive Standards
        </div>
        <p className="text-sm text-muted-foreground leading-relaxed">
          All materials on Digital Intelligence are strictly defensive and
          educational. Sample threat and news items marked as demonstration
          content are provided for training and awareness, and should not be
          treated as live emergency alerts.
        </p>
        <div className="pt-2">
          <Button asChild>
            <Link href="/academy">Explore the Learning Academy</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
