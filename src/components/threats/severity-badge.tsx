import { Badge } from "@/components/ui/badge";
import type { ThreatSeverity } from "@/types/domain";

const VARIANT_MAP: Record<
  ThreatSeverity,
  "critical" | "high" | "medium" | "low" | "info"
> = {
  Critical: "critical",
  High: "high",
  Medium: "medium",
  Low: "low",
  Informational: "info",
};

export function SeverityBadge({ severity }: { severity: ThreatSeverity }) {
  return <Badge variant={VARIANT_MAP[severity]}>{severity}</Badge>;
}
