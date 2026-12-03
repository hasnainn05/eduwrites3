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
import { Canvas3DWrapper } from "@/client/components/Canvas3DWrapper";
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
    { label: "Total Orders", value: totalOrders.toString(), icon: FileText, color: "indigo" },
    { label: "Completed", value: completedOrders.toString(), icon: CheckCircle, color: "emerald" },
    { label: "Total Spent", value: `${totalSpent.toFixed(2)}`, icon: DollarSign, color: "violet" },    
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
    <div className="min-h-screen bg-white py-6 sm:py-8 lg:py-12 px-4 sm:px-6 md:px-8 lg:px-12 xl:px-16">
      <Canvas3DWrapper />

      <div className="max-w-5xl mx-auto">
        {/* Header with User Info and Actions */}
        <div className="mb-8 sm:mb-12">
          <div className="flex flex-col sm:flex-row items-center sm:items-start justify-between gap-3 sm:gap-6">
            {/* Mobile: Modern Card Layout */}
            <div className="sm:hidden flex flex-col w-full bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl p-6 border border-slate-200 shadow-sm hover:shadow-md transition-shadow">
              {/* Logout Button - Top Right */}
              <div className="flex justify-end mb-4">
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-full bg-white text-red-600 hover:bg-red-50 transition-all shadow-sm hover:shadow-md border border-slate-200"
                  title="Logout"
                >
                  {loading === 3 && (<div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>)}
                  <LogOut size={20} />
                </button>
              </div>

              {/* Avatar */}
              <div className="flex justify-center mb-5">
                <div className="w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                  {user?.name && getAvatar(user?.name)}
                </div>
              </div>

              {/* Name */}
              <h1 className="text-2xl font-bold text-gray-900 text-center mb-3">
                {user?.name}
              </h1>

              {/* Email */}
              <div className="flex items-center justify-center gap-2 text-sm text-gray-600 bg-white rounded-2xl px-4 py-3 shadow-sm">
                <Mail size={18} className="text-indigo-500 flex-shrink-0" />
                <span className="truncate">{user?.email}</span>
              </div>
            </div>

            {/* Desktop: Horizontal Layout */}
            <div className="hidden sm:flex items-center gap-4 text-left w-full sm:w-auto">
              <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center text-white text-3xl font-bold shadow-lg flex-shrink-0">
                {user?.name && getAvatar(user?.name)}
              </div>
              <div className="flex-1 min-w-0">
                <h1 className="text-4xl font-bold text-gray-900 truncate">
                  {user?.name}
                </h1>
                <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-2 text-sm text-gray-600">
                  <span className="flex items-center gap-1 truncate">
                    <Mail size={14} className="flex-shrink-0" />
                    <span className="truncate">{user?.email}</span>
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar size={14} />
                    {user?.createdAt && formatDate(user?.createdAt)}
                  </span>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="hidden sm:flex items-center justify-center gap-2 px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-700 transition-all font-semibold text-sm shadow-md hover:shadow-lg flex-shrink-0 whitespace-nowrap"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>

        {/* Stats Grid - Compact for Mobile */}
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-6 mb-8 sm:mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className={`rounded-xl sm:rounded-2xl border border-gray-200 p-3 sm:p-6 hover:border-gray-300 hover:shadow-lg sm:hover:shadow-xl transition-all duration-300 ${colorMap[stat.color] || ""}`}
              >
                <div className="flex items-center justify-between mb-2 sm:mb-4">
                  <Icon
                    size={24}
                    className={`sm:size-8 ${
                      stat.color === "indigo"
                        ? "text-indigo-600"
                        : stat.color === "emerald"
                          ? "text-emerald-600"
                          : stat.color === "violet"
                            ? "text-violet-600"
                            : "text-amber-600"
                    }`}
                  />
                  <Zap size={12} className="hidden sm:block text-gray-400" />
                </div>
                <p className="text-xs sm:text-sm font-semibold text-gray-600 uppercase tracking-wide">
                  {stat.label}
                </p>
                <p className="text-lg sm:text-3xl font-bold text-gray-900 mt-2 sm:mt-3">
                  {stat.value}
                </p>
              </div>
            );
          })}
        </div>

        {/* Recent Orders Section */}
        <div>
          {/* Header */}
          <div className="flex items-center justify-between mb-4 sm:mb-6 gap-2">
            <div>
              <h2 className="text-lg sm:text-2xl font-bold text-gray-900">
                Recent Orders
              </h2>
              <p className="text-gray-600 text-xs sm:text-sm mt-0.5 sm:mt-1">
                Track your academic projects
              </p>
            </div>
            <Link
              href="/orders"
              className="inline-flex items-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 text-indigo-600 hover:text-indigo-700 font-semibold text-xs sm:text-sm transition-colors flex-shrink-0 whitespace-nowrap"
            >
              View All <ArrowRight size={14} className="sm:size-4" />
            </Link>
          </div>

          {/* Orders List */}
          <div className="space-y-3 sm:space-y-4 mb-8 sm:mb-12">
            {orders.length > 0 ? (
              orders.map((order, index) => (
                <div
                  key={index}
                  className="group rounded-lg sm:rounded-xl border border-gray-200 bg-white hover:border-indigo-300 hover:shadow-lg transition-all duration-300 overflow-hidden"
                >
                  <div className="p-3 sm:p-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
                    <div className="flex items-center gap-3 sm:gap-4 flex-1 min-w-0">
                      <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg sm:rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 flex items-center justify-center flex-shrink-0 shadow-md">
                        <FileText size={20} className="sm:size-6 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="font-bold text-sm sm:text-base text-gray-900 group-hover:text-indigo-600 transition-colors truncate">
                          {getServiceType(order?.service)}
                        </h4>
                        <div className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 mt-1 text-xs text-gray-600">
                          <span className="flex items-center gap-1 truncate">
                            <Clock size={12} className="flex-shrink-0" />
                            {/* {new Date(order?.deadline)?.toLocaleString('en-US', {
                              month: 'short',
                              day: '2-digit',
                              year: 'numeric',
                            })} */}
                            {formatDate(order?.deadline)}
                          </span>
                          <span className="hidden sm:block font-semibold text-gray-900">
                            {order._id}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0 justify-end">
                      <span
                        className={`px-2 sm:px-3 py-1 sm:py-1.5 rounded-full text-xs font-semibold whitespace-nowrap ${
                          order.status === "completed"
                            ? "bg-emerald-100 text-emerald-700"
                            : order.status === "in-progress"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {order.status}
                      </span>
                      <span className="font-bold text-sm sm:text-lg text-gray-900 whitespace-nowrap">
                        {order.budget}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-lg sm:rounded-xl border border-gray-200 bg-gray-50 p-6 sm:p-12 text-center">
                <FileText
                  size={32}
                  className="sm:size-10 text-gray-300 mx-auto mb-3 sm:mb-4"
                />
                <p className="text-gray-600 mb-4 sm:mb-6 text-sm sm:text-base">
                  No orders yet
                </p>
                <Link
                  href="/order"
                  className="inline-flex items-center gap-2 px-4 sm:px-6 py-2 sm:py-3 bg-indigo-600 text-white rounded-lg sm:rounded-xl hover:bg-indigo-700 transition-all font-semibold text-xs sm:text-sm shadow-md"
                >
                  Create Your First Order{" "}
                  <ArrowRight size={14} className="sm:size-4" />
                </Link>
              </div>
            )}
          </div>

          {/* CTA Section */}
          <div className="rounded-lg sm:rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 p-4 sm:p-8 text-white overflow-hidden relative">
            <div className="absolute top-0 right-0 w-32 h-32 sm:w-40 sm:h-40 bg-white/10 rounded-full -mr-16 sm:-mr-20 -mt-16 sm:-mt-20"></div>
            <div className="relative z-10">
              <h3 className="text-lg sm:text-2xl font-bold mb-2 sm:mb-3">
                Ready to start?
              </h3>
              <p className="text-white/90 mb-4 sm:mb-6 text-sm sm:text-base">
                Place a new order and get professional academic writing
                assistance today.
              </p>
              <Link
                href="/order"
                className="inline-flex items-center gap-2 px-4 sm:px-8 py-2 sm:py-3 bg-white text-indigo-600 rounded-lg sm:rounded-xl hover:bg-gray-50 transition-all font-bold text-sm sm:text-base shadow-lg hover:shadow-xl"
              >
                Place New Order <ArrowRight size={14} className="sm:size-5" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
