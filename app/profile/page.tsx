"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  LogOut,
  FileText,
  DollarSign,
  CheckCircle,
  ArrowRight,
  Star,
  Calendar,
  Mail,
  Eye,
  Clock,
  Zap,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { formatDate, getAvatar, getServiceType } from "@/lib/utils";
import { log } from "console";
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
}

export default function Profile() {
  const [user, setUserDetail] = useState<TUser | null>(null);

  const router = useRouter();

  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(1);

  const { setUser } = useUserContext()

  // const orders = [
  //   {
  //     id: "#ORD-001",
  //     service: "Essay Writing",
  //     status: "Completed",
  //     amount: "$99",
  //     date: "Dec 20, 2024",
  //   },
  //   {
  //     id: "#ORD-002",
  //     service: "Research Paper",
  //     status: "In Progress",
  //     amount: "$249",
  //     date: "Dec 22, 2024",
  //   },
  //   {
  //     id: "#ORD-003",
  //     service: "Thesis Writing",
  //     status: "Pending",
  //     amount: "$2,999",
  //     date: "Dec 23, 2024",
  //   },
  // ];

  const totalOrders = orders.length;

  const completedOrders = orders.filter(
    (o) => o.status === "completed"
  ).length;

  const totalSpent = orders
    .filter((o) => o.status === "completed")
    .reduce((sum, o) => sum + (o.budget || 0), 0);


  const stats = [
    { label: "Total orders", value: totalOrders.toString(), icon: FileText },
    { label: "Completed", value: completedOrders.toString(), icon: CheckCircle },
    { label: "Total spent", value: `$${totalSpent.toFixed(2)}`, icon: DollarSign },
  ];

  // const handleLogout = () => {
  //   localStorage.removeItem("isLoggedIn");
  //   localStorage.removeItem("userEmail");
  //   window.location.href = "/";
  // };

  const handleLogout = async () => {
    try {
      setLoading(3)
      await fetch("/api/auth/logout", { method: "POST" });
      
      setUser(null);
      router.replace("/login");
    } catch (err) {
      console.log("Error : ", err)
    } finally {
      setLoading(0);
    }
  };


  const colorMap: { [key: string]: string } = {
    indigo: "text-indigo-600 bg-indigo-50",
    emerald: "text-emerald-600 bg-emerald-50",
    violet: "text-violet-600 bg-violet-50",
    amber: "text-amber-600 bg-amber-50",
  };


  useEffect(() => {
    const fetchOrders = async () => {
      setLoading(1);
      try {
        const res = await fetch("/api/orders/my", {
          credentials: "include",
        });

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
        const res = await fetch("/api/auth/me", {
          credentials: "include",
        });

        if (res.status === 401) {
          if (DEMO_BYPASS_AUTH) {
            setUserDetail(DEMO_USER);
            return;
          }
          router.replace("/login");
          return;
        }

        const data = await res.json();
        // console.log("data : ", data)
        setUserDetail(data?.user);
      } catch (error) {
        console.error("Failed to fetch orders", error);
      } finally {
        setLoading(0);
      }
    };

    fetchUser();
  }, [router]);

  if(loading === 1){
    return <ProfileSkeleton />
  }


  return (
    <div className="mx-auto max-w-4xl">

      {/* Profile header */}
      <div className="overflow-hidden rounded-xl border border-border bg-white">
        <div className="h-20 bg-ink sm:h-24" />
        <div className="px-5 pb-6 sm:px-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-end">
              <div className="-mt-10 flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-gold text-2xl font-semibold text-ink shadow-sm sm:-mt-12 sm:h-24 sm:w-24">
                {user?.name && getAvatar(user.name)}
              </div>
              <div className="text-center sm:pb-1 sm:text-left">
                <h1 className="font-serif text-2xl font-medium text-ink sm:text-3xl">{user?.name}</h1>
                <div className="mt-1 flex flex-col items-center gap-1 text-sm text-muted-foreground sm:flex-row sm:gap-4">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail size={14} /> {user?.email}
                  </span>
                  {user?.createdAt && (
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar size={14} /> Joined {formatDate(user.createdAt)}
                    </span>
                  )}
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-border px-4 py-2.5 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 sm:mb-1"
            >
              <LogOut size={16} /> {loading === 3 ? "Signing out…" : "Sign out"}
            </button>
          </div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-4">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <div key={stat.label} className="rounded-xl border border-border bg-white p-4 sm:p-5">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold-soft text-ink">
                <Icon size={17} />
              </span>
              <p className="mt-3 text-xs font-medium uppercase tracking-wide text-muted-foreground">{stat.label}</p>
              <p className="mt-1 font-serif text-2xl font-medium text-ink tabular-nums sm:text-3xl">{stat.value}</p>
            </div>
          );
        })}
      </div>

      {/* Recent orders */}
      <div className="mt-8 flex items-end justify-between">
        <div>
          <h2 className="font-serif text-xl font-medium text-ink sm:text-2xl">Recent orders</h2>
          <p className="mt-0.5 text-sm text-muted-foreground">Track your academic projects.</p>
        </div>
        <Link href="/orders" className="inline-flex items-center gap-1 text-sm font-semibold text-ink hover:underline">
          View all <ArrowRight size={15} />
        </Link>
      </div>

      <div className="mt-4 space-y-3">
        {orders.length > 0 ? (
          orders.slice(0, 5).map((order) => (
            <div
              key={order._id}
              className="flex items-center justify-between gap-4 rounded-xl border border-border bg-white p-4 transition-shadow hover:shadow-sm"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-ink/5 text-ink">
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
                  className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ring-1 ring-inset ${
                    order.status === "completed"
                      ? "bg-emerald-50 text-emerald-700 ring-emerald-200"
                      : order.status === "in-progress"
                        ? "bg-blue-50 text-blue-700 ring-blue-200"
                        : order.status === "cancelled"
                          ? "bg-red-50 text-red-700 ring-red-200"
                          : "bg-amber-50 text-amber-700 ring-amber-200"
                  }`}
                >
                  {order.status === "in-progress" ? "In progress" : order.status}
                </span>
              </div>
            </div>
          ))
        ) : (
          <div className="rounded-xl border border-dashed border-border bg-white p-10 text-center">
            <FileText size={34} className="mx-auto mb-3 text-muted-foreground/50" />
            <p className="text-muted-foreground">You have no orders yet.</p>
            <Link
              href="/order"
              className="mt-5 inline-flex items-center gap-2 rounded-md bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
            >
              Place your first order <ArrowRight size={15} />
            </Link>
          </div>
        )}
      </div>

      {/* CTA */}
      <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-xl bg-gold-soft px-6 py-8 sm:flex-row sm:items-center sm:px-8">
        <div>
          <h3 className="font-serif text-2xl font-medium text-ink">Need another paper?</h3>
          <p className="mt-1 text-muted-foreground">Get a price in seconds and matched with a specialist today.</p>
        </div>
        <Link
          href="/order"
          className="inline-flex shrink-0 items-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-ink-soft"
        >
          Place new order <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
}
