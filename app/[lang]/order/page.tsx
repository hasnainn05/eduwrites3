import { Suspense } from "react";
import { OrderClient } from "./OrderClient";
import { pageLang, type LangParams } from "@/lib/i18n/page";

export default async function OrderPage({ params }: LangParams) {
  const { t } = await pageLang(params);
  return (
    <Suspense
      fallback={
        <div className="rounded-lg border border-border bg-white p-10 text-center text-muted-foreground">
          {t.order.loading}
        </div>
      }
    >
      <OrderClient />
    </Suspense>
  );
}
