"use client";

import ErrorScreen from "@/components/ErrorScreen";

export default function AdminError({ error }: { error: Error & { digest?: string } }) {
  return (
    <ErrorScreen
      error={error}
      title="Something went wrong"
      text="This page hit an error. Reload it to try again; nothing you saved is lost."
      button="Reload page"
    />
  );
}
