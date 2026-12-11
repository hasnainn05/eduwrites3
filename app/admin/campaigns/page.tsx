"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { toast } from "react-toastify";
import { ChevronRight, Loader2, Megaphone, Plus } from "lucide-react";
import { useAdminActivity } from "@/components/admin/AdminActivity";
import { CampaignStatus, audienceLabel } from "@/components/admin/campaign";
import { EmptyState, Panel } from "@/components/admin/ui";
import { leadApi } from "@/lib/adminLeads";
import { mailDateTime, type Campaign } from "@/lib/adminMail";

/** Email campaigns: one email to many leads and/or students. */
export default function Campaigns() {
  const [list, setList] = useState<Campaign[] | null>(null);
  const activity = useAdminActivity();
  useEffect(() => {
    leadApi<{ campaigns: Campaign[] }>("/api/admin/campaigns")
      .then((d) => setList(d.campaigns))
      .catch(() => toast.error("Couldn't load campaigns. Please refresh."));
  }, [activity]);

  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Campaigns</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Send one email (a discount, news…) to your leads, your students, or both. Each email has an unsubscribe link,
            and people who unsubscribe are left out automatically.
          </p>
        </div>
        <Link
          href="/admin/campaigns/new"
          className="inline-flex items-center gap-2 self-start rounded-md bg-[#3d5afe] px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-[#3246e8] sm:self-auto"
        >
          <Plus size={15} /> New campaign
        </Link>
      </div>

      <Panel className="overflow-hidden">
        {list === null ? (
          <div className="flex justify-center py-16">
            <Loader2 className="animate-spin text-muted-foreground" />
          </div>
        ) : list.length === 0 ? (
          <EmptyState
            icon={Megaphone}
            title="No campaigns yet"
            description="Write your first email, choose who gets it, send yourself a test, then send."
            action={
              <Link href="/admin/campaigns/new" className="text-sm font-semibold text-[#3d5afe] hover:underline">
                New campaign
              </Link>
            }
          />
        ) : (
          <ul className="divide-y divide-border">
            {list.map((c) => (
              <li key={c.id}>
                <Link href={`/admin/campaigns/${c.id}`} className="flex items-center gap-4 px-5 py-4 hover:bg-secondary/60">
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-ink">{c.subject}</p>
                    <p className="mt-0.5 truncate text-sm text-muted-foreground">
                      {audienceLabel(c.audience)} · {mailDateTime(c.created_at)}
                    </p>
                  </div>
                  <div className="hidden text-right text-sm sm:block">
                    <p className="font-semibold text-ink">
                      {c.sent} / {c.total}
                    </p>
                    <p className="text-xs text-muted-foreground">sent</p>
                  </div>
                  <CampaignStatus c={c} />
                  <ChevronRight size={16} className="text-muted-foreground" />
                </Link>
              </li>
            ))}
          </ul>
        )}
      </Panel>
    </div>
  );
}
