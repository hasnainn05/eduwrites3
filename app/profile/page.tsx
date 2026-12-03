"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LogOut,
  FileText,
  DollarSign,
  CheckCircle,
  ArrowRight,
  Clock,
  Loader2,
  Mail,
  CalendarDays,
  Plus,
  ShieldCheck,
  Headphones,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { formatDate, getAvatar, getServiceType } from "@/lib/utils";
import { ProfileSkeleton } from "@/components/ProfileSkeleton";
import { useUserContext } from "@/context/useUserContext";
import { DEMO_BYPASS_AUTH, DEMO_USER } from "@/lib/demoAuth";

interface Order {
  _id: string;
  service: string;
  status: "pending" | "in-progress" | "completed" | "cancelled";
  budget: number;
  deadline: string;
}

type TUser = {
  _id: string;
  name: string;
  email: string;
  createdAt: string;
  role: string;
};

export default function Profile() {
  const [user, setUserDetail] = useState<TUser | null>(null);
  const router = useRouter();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(1);
  const { setUser } = useUserContext();

  const totalOrders = orders.length;
  const inProgress = orders.filter((o) => o.status === "in-progress").length;
  const completedOrders = orders.filter((o) => o.status === "completed").length;
  const totalSpent = orders
    .filter((o) => o.status === "completed")
    .reduce((sum, o) => sum + (o.budget || 0), 0);

  const stats = [
    { label: "Total orders", value: totalOrders.toString(), icon: FileText, tint: "bg-ink/5 text-ink" },
    { label: "In progress", value: inProgress.toString(), icon: Clock, tint: "bg-blue-50 text-blue-600" },
    { label: "Completed", value: completedOrders.toString(), icon: CheckCircle, tint: "bg-emerald-50 text-emerald-600" },
    { label: "Total spent", value: `$${totalSpent.toFixed(2)}`, icon: DollarSign, tint: "bg-gold-soft text-ink" },
  ];

  const handleLogout = async () => {
    try {
      setLoading(3);
      await fetch("/api/auth/logout", { method: "POST" });
      setUser(null);
      router.replace("/login");
    } catch (err) {
      console.log("Error : ", err);
    } finally {
      setLoading(0);
    }
  };

  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(1);
      try {
        const res = await fetch("/api/orders/my", { credentials: "include" });
        if (res.status === 401) {
          if (DEMO_BYPASS_AUTH) {
            setOrders([]);
            return;
          }
          router.replace("/login");
          return;
        }
        const data = await res.json();
        setOrders(data);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setLoading(0);
      }
    };
    fetchOrders();
  }, [router]);

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(1);
      try {
        const res = await fetch("/api/auth/me", { credentials: "include" });
        if (res.status === 401) {
          if (DEMO_BYPASS_AUTH) {
            setUserDetail(DEMO_USER);
            return;
          }
          router.replace("/login");
          return;
        }
        const data = await res.json();
        setUserDetail(data?.user);
      } catch (error) {
        console.error("Failed to fetch user", error);
      } finally {
        setLoading(0);
      }
    };
    fetchUser();
  }, [router]);

  if (loading === 1) {
    return <ProfileSkeleton />;
  }

  const statusPill = (status: Order["status"]) =>
    status === "completed"
      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
      : status === "in-progress"
        ? "bg-blue-50 text-blue-700 ring-blue-200"
        : status === "cancelled"
          ? "bg-red-50 text-red-700 ring-red-200"
          : "bg-amber-50 text-amber-700 ring-amber-200";

  return (
    <div className="mx-auto max-w-6xl">
      {/* Greeting banner */}
      <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-8 text-white sm:px-10 sm:py-10">
        <div
          className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-gold/20 blur-2xl"
          aria-hidden
        />
        <div className="relative flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4 sm:gap-5">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gold text-2xl font-semibold text-ink shadow-lg sm:h-20 sm:w-20 sm:text-3xl">
              {user?.name ? getAvatar(user.name) : "—"}
            </div>
            <div className="min-w-0">
              <p className="text-sm text-white/60">Welcome back,</p>
              <h1 className="font-serif text-2xl font-medium sm:text-3xl">{user?.name}</h1>
              <div className="mt-2 flex flex-col gap-1.5 text-sm text-white/70 sm:flex-row sm:gap-5">
                {user?.email && (
                  <span className="inline-flex items-center gap-1.5">
                    <Mail size={14} /> {user.email}
                  </span>
                )}
                {user?.createdAt && (
                  <span className="inline-flex items-center gap-1.5">
                    <CalendarDays size={14} /> Member since {formatDate(user.createdAt)}
                  </span>
                )}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/order"
              className="inline-flex items-center gap-2 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft"
            >
              <Plus size={16} /> New order
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 rounded-full border border-white/25 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            >
              {loading === 3 ? <Loader2 size={16} className="animate-spin" /> : <LogOut size={16} />}
              <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </div>

      {/* Stat tiles */}
      <div className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map((s) => {
          const Icon = s.icon;
          return (
            <div key={s.label} className="rounded-2xl border border-border bg-white p-5">
              <span className={`flex h-10 w-10 items-center justify-center rounded-xl ${s.tint}`}>
                <Icon size={18} />
              </span>
              <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">
                {s.label}
              </p>
              <p className="mt-1 font-serif text-2xl font-medium text-ink tabular-nums sm:text-3xl">
                {s.value}
              </p>
            </div>
          );
        })}
      </div>

      {/* Two-column area */}
      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* Recent orders */}
        <div className="lg:col-span-2">
          <div className="flex items-end justify-between">
            <h2 className="font-serif text-xl font-medium text-ink">Recent orders</h2>
            <Link
              href="/orders"
              className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:underline"
            >
              View all <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-4 space-y-3">
            {orders.length > 0 ? (
              orders.slice(0, 6).map((order) => (
                <div
                  key={order._id}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-white p-4 transition-shadow hover:shadow-sm"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-ink/5 text-ink">
                      <FileText size={18} />
                    </span>
                    <div className="min-w-0">
                      <h4 className="truncate font-semibold text-ink">
                        {getServiceType(order?.service) || order?.service}
                      </h4>
                      <p className="mt-0.5 inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Clock size={12} /> Due {formatDate(order?.deadline)}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {order.budget ? (
                      <span className="font-semibold text-ink tabular-nums">${order.budget}</span>
                    ) : null}
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${statusPill(order.status)}`}
                    >
                      {order.status === "in-progress" ? "In progress" : order.status}
                    </span>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-white p-10 text-center">
                <FileText size={34} className="mx-auto mb-3 text-muted-foreground/50" />
                <p className="text-muted-foreground">You have no orders yet.</p>
                <Link
                  href="/order"
                  className="mt-5 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
                >
                  Place your first order <ArrowRight size={15} />
                </Link>
              </div>
            )}
          </div>
        </div>

        {/* Side column */}
        <div className="space-y-6">
          {/* Account details */}
          <div className="rounded-2xl border border-border bg-white p-6">
            <h3 className="font-serif text-lg font-medium text-ink">Account</h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex items-start justify-between gap-3">
                <dt className="text-muted-foreground">Name</dt>
                <dd className="text-right font-medium text-ink">{user?.name}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-muted-foreground">Email</dt>
                <dd className="break-all text-right font-medium text-ink">{user?.email}</dd>
              </div>
              <div className="flex items-start justify-between gap-3">
                <dt className="text-muted-foreground">Member since</dt>
                <dd className="text-right font-medium text-ink">
                  {user?.createdAt ? formatDate(user.createdAt) : "—"}
                </dd>
              </div>
              <div className="flex items-center justify-between gap-3 border-t border-border pt-3">
                <dt className="text-muted-foreground">Status</dt>
                <dd>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-200">
                    <ShieldCheck size={13} /> Active
                  </span>
                </dd>
              </div>
            </dl>
          </div>

          {/* Help / CTA */}
          <div className="rounded-2xl bg-gold-soft p-6">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-ink text-gold">
              <Headphones size={18} />
            </span>
            <h3 className="mt-3 font-serif text-lg font-medium text-ink">Need a hand?</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Our team is here to help with any question about your orders.
            </p>
            <Link
              href="/contact"
              className="mt-4 inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
            >
              Contact support <ArrowRight size={15} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
