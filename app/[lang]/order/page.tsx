import { Suspense } from "react";
import { OrderClient } from "./OrderClient";

export default function OrderPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-lg border border-border bg-white p-10 text-center text-muted-foreground">
          Loading order form…
        </div>
      }
    >
      <OrderClient />
    </Suspense>
  );
}
