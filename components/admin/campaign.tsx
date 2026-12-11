"use client";

import { Badge } from "@/components/admin/ui";
import type { Campaign } from "@/lib/adminMail";

export const audienceLabel = (json: string) => {
  try {
    const a = JSON.parse(json) as { kind: string; statuses?: string[]; campaign?: string };
    const base =
      a.kind === "students" ? "Students" : a.kind === "both" ? "Leads + students" : a.kind === "list" ? "Pasted list" : "Leads";
    const extra = [a.statuses?.length ? a.statuses.join(", ").replace(/_/g, " ") : "", a.campaign ?? ""].filter(Boolean).join(" · ");
    return extra ? `${base} (${extra})` : base;
  } catch {
    return "";
  }
};

export function CampaignStatus({ c }: { c: Campaign }) {
  if (c.status === "sent") return <Badge tone="completed">Sent</Badge>;
  if (c.status === "paused") return <Badge tone="pending">Paused</Badge>;
  return <Badge tone="in-progress">Sending</Badge>;
}
