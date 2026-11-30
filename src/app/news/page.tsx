import { getApprovedNews } from "@/lib/data/repository";
import { formatDate } from "@/lib/utils";
import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Newspaper, ExternalLink, Calendar } from "lucide-react";

export const metadata = {
  title: "Cybersecurity Intelligence News",
};

export default async function NewsPage() {
  const news = await getApprovedNews();

  return (
    <section className="container mx-auto max-w-6xl px-4 py-12">
      {/* ── Header ── */}
      <div className="mb-10 text-center">
        <div className="mb-4 flex items-center justify-center gap-3">
          <Newspaper className="h-8 w-8 text-primary" />
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Cybersecurity Intelligence News Centre
          </h1>
        </div>
        <p className="mx-auto max-w-2xl text-muted-foreground">
          Stay informed with the latest cybersecurity developments, threat
          intelligence, and industry analysis — curated from trusted and
          authoritative sources.
        </p>
      </div>

      {/* ── Demonstration notice ── */}
      <div className="mb-8 rounded-lg border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-center text-sm text-amber-700 dark:text-amber-400">
        Items marked with a{" "}
        <Badge variant="medium" className="mx-1">
          Demonstration
        </Badge>{" "}
        badge are sample entries included for illustrative purposes only.
      </div>

      {/* ── News grid ── */}
      {news.length === 0 ? (
        <p className="py-20 text-center text-muted-foreground">
          No news articles are available at the moment. Check back soon.
        </p>
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((item) => (
            <Card
              key={item.id}
              className="flex flex-col justify-between transition-shadow hover:shadow-lg"
            >
              <CardHeader className="space-y-3">
                {/* Category & demonstration badges */}
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="secondary">{item.category}</Badge>
                  {item.isDemonstration && (
                    <Badge variant="medium">
                      Demonstration
                    </Badge>
                  )}
                </div>

                {/* Headline */}
                <CardTitle className="text-lg leading-snug">
                  {item.headline}
                </CardTitle>

                {/* Summary */}
                <CardDescription className="line-clamp-4 text-sm">
                  {item.summary}
                </CardDescription>
              </CardHeader>

              <CardFooter className="flex flex-col items-start gap-3 border-t pt-4 text-xs text-muted-foreground">
                {/* Source */}
                <div className="flex w-full items-center justify-between gap-2">
                  <span className="font-medium">{item.sourceName}</span>
                  {item.sourceUrl && (
                    <a
                      href={item.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-primary hover:underline"
                    >
                      Source
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  )}
                </div>

                {/* Published date */}
                {item.publishedAt && (
                  <div className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" />
                    <time dateTime={new Date(item.publishedAt).toISOString()}>
                      {formatDate(item.publishedAt)}
                    </time>
                  </div>
                )}
              </CardFooter>
            </Card>
          ))}
        </div>
      )}
    </section>
  );
}
