"use client";

import { useSearchParams } from "next/navigation";
import OrderForm, { type OrderFormDefaults } from "@/components/OrderForm";
import { getService } from "@/lib/services";
import { asSpacing } from "@/lib/orderPricing";

export function OrderClient() {
  const params = useSearchParams();
  const defaults: OrderFormDefaults = {};

  const type = params.get("type");
  if (type === "writing" || type === "editing") defaults.type = type;
  defaults.paper = params.get("paper") ?? undefined;
  defaults.level = params.get("level") ?? undefined;
  defaults.language = params.get("language") ?? undefined;
  defaults.deadline = params.get("deadline") ?? undefined;
  defaults.deadlineAt = params.get("due") ?? undefined;
  const pages = Number(params.get("pages"));
  if (pages > 0) defaults.pages = pages;
  defaults.spacing = asSpacing(params.get("spacing"));

  // Older links use ?service=<slug>, e.g. "thesis" or "thesis-proofreading".
  const service = getService(params.get("service") ?? "");
  if (service && !defaults.type) {
    defaults.type = service.order.type;
    defaults.paper = service.order.paper;
  }

  return <OrderForm defaults={defaults} />;
}
