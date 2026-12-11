"use client";

import { useAdminAccount } from "@/components/admin/AdminAccount";
import PaymentsSettings from "@/components/admin/PaymentsSettings";

/** Admin → Payments: card payments (Stripe) and bank transfer details. */
export default function AdminPaymentsPage() {
  const isSuper = useAdminAccount().account?.role === "super_admin";
  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Payments</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          How students pay: by card through Stripe, or by bank transfer to your accounts.
        </p>
      </div>
      <PaymentsSettings isSuper={isSuper} />
    </div>
  );
}
