"use client";

import * as React from "react";
import { Mail, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterSection() {
  const [email, setEmail] = React.useState("");
  const [status, setStatus] = React.useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [message, setMessage] = React.useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setMessage("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setMessage(data.error || "Unable to subscribe right now.");
        return;
      }
      setStatus("success");
      setMessage(
        data.message ||
          "Subscribed! You will receive curated cybersecurity awareness updates."
      );
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-3xl border border-border bg-gradient-to-br from-[#071426] via-[#0B1F38] to-[#0d2747] p-8 sm:p-12 text-white shadow-lg">
        <div className="grid gap-8 lg:grid-cols-2 lg:items-center">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#19D3E5]/30 bg-[#19D3E5]/10 px-3 py-1 text-xs font-medium text-[#19D3E5]">
              <Mail className="h-3.5 w-3.5" />
              Weekly Security Briefing
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
              Stay Ahead of Emerging Cyber Threats
            </h2>
            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
              Subscribe for verified cybersecurity advisories, new academy
              lessons, and practical digital hygiene tips—strictly educational,
              never spam.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="flex flex-col gap-3 sm:flex-row">
              <Input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address for cybersecurity newsletter"
                className="h-12 bg-[#071426]/80 border-slate-700 text-white placeholder:text-slate-400"
              />
              <Button
                type="submit"
                size="lg"
                disabled={status === "loading"}
                className="h-12 shrink-0 px-6"
              >
                {status === "loading" ? "Subscribing..." : "Subscribe"}
              </Button>
            </div>

            {status === "success" && (
              <p className="flex items-center gap-2 text-sm text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                {message}
              </p>
            )}
            {status === "error" && (
              <p className="text-sm text-red-400">{message}</p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
