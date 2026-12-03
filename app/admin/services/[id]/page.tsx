"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { ServiceEditor } from "@/client/components/admin/ServiceEditor";
import { DEMO_BYPASS_AUTH } from "@/lib/demoAuth";
import { emptyService, type ServiceDoc } from "@/client/components/admin/serviceTypes";

/** Fill in any missing nested defaults so the editor never hits undefined. */
function normalize(doc: Partial<ServiceDoc>): ServiceDoc {
  const base = emptyService();
  return {
    ...base,
    ...doc,
    pricing: { ...base.pricing, ...(doc.pricing ?? {}) },
    rules: {
      ...base.rules,
      ...(doc.rules ?? {}),
      promo: { ...base.rules.promo, ...(doc.rules?.promo ?? {}) },
      rushSurcharges: doc.rules?.rushSurcharges ?? [],
      discounts: doc.rules?.discounts ?? [],
      languagePricing: doc.rules?.languagePricing ?? [],
      countryPricing: doc.rules?.countryPricing ?? [],
    },
    languages: doc.languages ?? ["English"],
  } as ServiceDoc;
}

export default function EditServicePage() {
  const params = useParams();
  const router = useRouter();
  const id = String(params.id);
  const [service, setService] = useState<ServiceDoc | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    (async () => {
      try {
        const res = await fetch(`/api/admin/services/${id}`, { credentials: "include" });
        if (res.status === 401 || res.status === 403) {
          if (DEMO_BYPASS_AUTH) {
            setNotFound(true);
            return;
          }
          router.replace("/login");
          return;
        }
        if (res.status === 404) {
          setNotFound(true);
          return;
        }
        const data = await res.json();
        setService(normalize(data));
      } catch (e) {
        console.error("Failed to load service", e);
        setNotFound(true);
      }
    })();
  }, [id, router]);

  if (notFound) {
    return (
      <div className="p-6 text-sm text-muted-foreground">
        This service could not be loaded. It may not exist, or you may need to sign in as an admin.
      </div>
    );
  }

  if (!service) {
    return (
      <div className="flex items-center gap-2 p-10 text-sm text-muted-foreground">
        <Loader2 size={16} className="animate-spin" /> Loading service…
      </div>
    );
  }

  return <ServiceEditor mode="edit" initial={service} />;
}
