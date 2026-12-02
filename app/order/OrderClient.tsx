"use client";

import { useSearchParams } from "next/navigation";
import OrderForm, { type OrderFormDefaults } from "@/components/OrderForm";

// Older links use ?service=<slug> (e.g. "thesis" or "thesis-proofreading").
const SERVICE_TO_PAPER: Record<string, string> = {
  essay: "essay",
  assignment: "assignment",
  research: "research-paper",
  thesis: "thesis",
  dissertation: "dissertation",
};

export function OrderClient() {
  const params = useSearchParams();
  const defaults: OrderFormDefaults = {};

  const type = params.get("type");
  if (type === "writing" || type === "editing") defaults.type = type;
  defaults.paper = params.get("paper") ?? undefined;
  defaults.level = params.get("level") ?? undefined;
  defaults.deadline = params.get("deadline") ?? undefined;
  const pages = Number(params.get("pages"));
  if (pages > 0) defaults.pages = pages;

  const service = params.get("service");
  if (service && !defaults.type) {
    const isEditing = service.includes("proofreading") || service.includes("editing");
    defaults.type = isEditing ? "editing" : "writing";
    const base = service.replace(/-?(proofreading|editing)$/, "");
    defaults.paper = SERVICE_TO_PAPER[base] ?? (isEditing ? "essay" : undefined);
  }

  return <OrderForm defaults={defaults} />;
}
