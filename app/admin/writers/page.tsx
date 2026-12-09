"use client";

import WritersManager from "@/components/admin/WritersManager";
import { Panel } from "@/components/admin/ui";

export default function AdminWriters() {
  return (
    <div className="space-y-5 p-4 sm:p-6">
      <div>
        <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">Writers</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Add your writers here, then assign them to orders from each order&apos;s page.
        </p>
      </div>
      <Panel className="p-5">
        <WritersManager />
      </Panel>
    </div>
  );
}
