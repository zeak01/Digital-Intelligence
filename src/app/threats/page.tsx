import type { Metadata } from "next";
import { ShieldAlert } from "lucide-react";
import { getPublishedThreats } from "@/lib/data/repository";
import { ThreatExplorer } from "@/components/threats/threat-explorer";

export const metadata: Metadata = {
  title: "Cyber Threat Intelligence Centre",
  description:
    "Explore verified cybersecurity threat briefs, warning signs, and recommended protective measures.",
};

export default async function ThreatsPage() {
  const threats = await getPublishedThreats();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-8">
      <div className="space-y-3">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#168BFF]/30 bg-[#168BFF]/10 px-3 py-1 text-xs font-semibold text-[#168BFF]">
          <ShieldAlert className="h-3.5 w-3.5" />
          Cyber Threat Intelligence Centre
        </div>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
          Cyber Threat Intelligence
        </h1>
        <p className="max-w-3xl text-sm sm:text-base text-muted-foreground leading-relaxed">
          Search and filter educational threat intelligence briefs across 12
          threat categories. Confirmed advisories are clearly distinguished from
          developing reports, with practical defensive steps and source
          references.
        </p>
      </div>

      <ThreatExplorer threats={threats} />
    </div>
  );
}
