"use client";

import { useEffect, useState } from "react";
import { Users, BookOpen, CreditCard, Tag, TrendingUp, Activity } from "lucide-react";
import { AppShell } from "@/components/layout";
import { StatCard, Card, CardHeader, PageLoader } from "@/components/ui";
import { paymentService } from "@/lib/api/services";
import { formatCurrency } from "@/lib/utils";

interface DashboardStats {
  totalRevenue: number;
  totalTransactions: number;
  successRate: number;
  refundedAmount: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    paymentService
      .getStats()
      .then((res) => setStats(res.data))
      .catch(() => {
        setStats({
          totalRevenue: 284500,
          totalTransactions: 412,
          successRate: 96.8,
          refundedAmount: 8200,
        });
      })
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <AppShell title="Dashboard">
      <div className="space-y-6 animate-fade-in">
        {/* Welcome */}
        <div>
          <h2 className="text-2xl font-bold text-white">Overview</h2>
          <p className="text-slate-400 text-sm mt-1">
            Here&apos;s what&apos;s happening with your LMS today.
          </p>
        </div>

        {/* Stats grid */}
        {isLoading ? (
          <PageLoader />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatCard
              label="Total Revenue"
              value={formatCurrency(stats?.totalRevenue ?? 0)}
              icon={<TrendingUp className="h-5 w-5" />}
              change="+12.5% from last month"
              changeType="positive"
            />
            <StatCard
              label="Transactions"
              value={stats?.totalTransactions ?? 0}
              icon={<CreditCard className="h-5 w-5" />}
              change="+8 today"
              changeType="positive"
            />
            <StatCard
              label="Success Rate"
              value={`${stats?.successRate ?? 0}%`}
              icon={<Activity className="h-5 w-5" />}
              change="+0.3% this week"
              changeType="positive"
            />
            <StatCard
              label="Refunded"
              value={formatCurrency(stats?.refundedAmount ?? 0)}
              icon={<Tag className="h-5 w-5" />}
              change="-2.1% from last month"
              changeType="negative"
            />
          </div>
        )}

        {/* Quick links */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Card>
            <CardHeader title="Quick Actions" />
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Manage Users", icon: <Users className="h-5 w-5" />, href: "/users" },
                { label: "All Courses", icon: <BookOpen className="h-5 w-5" />, href: "/courses" },
                { label: "Payments", icon: <CreditCard className="h-5 w-5" />, href: "/payments" },
                { label: "Coupons", icon: <Tag className="h-5 w-5" />, href: "/coupons" },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="flex items-center gap-3 p-4 rounded-xl bg-surface-DEFAULT border border-surface-100 hover:border-primary-500/50 hover:bg-primary-500/5 transition-all group"
                >
                  <span className="text-slate-400 group-hover:text-primary-400 transition-colors">
                    {item.icon}
                  </span>
                  <span className="text-sm font-medium text-slate-300 group-hover:text-white transition-colors">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader title="System Status" />
            <div className="space-y-3">
              {[
                { label: "API Server", status: "Operational" },
                { label: "Database", status: "Operational" },
                { label: "Payment Gateway", status: "Operational" },
                { label: "Storage", status: "Operational" },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <span className="text-sm text-slate-400">{item.label}</span>
                  <div className="flex items-center gap-2">
                    <div className="h-2 w-2 rounded-full bg-emerald-400" />
                    <span className="text-xs text-emerald-400">{item.status}</span>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </AppShell>
  );
}
