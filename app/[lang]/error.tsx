"use client";

import ErrorScreen from "@/components/ErrorScreen";
import { useI18n } from "@/components/i18n/I18n";

export default function PageError({ error }: { error: Error & { digest?: string } }) {
  const { t } = useI18n();
  return <ErrorScreen error={error} title={t.errorPage.title} text={t.errorPage.text} button={t.errorPage.reload} />;
}
