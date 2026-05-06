"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout";
import { Card, StatCard } from "@/components/ui";
import {
  PaymentTable,
  PaymentFilters,
  PaymentPageHeader,
} from "@/components/payments";
import { usePayments } from "@/hooks";
import { TrendingUp, CheckCircle, RefreshCcw, CreditCard } from "lucide-react";
import { formatCurrency } from "@/lib/utils";

export default function PaymentsPage() {
  const {
    data: payments,
    isLoading,
    total,
    totalPages,
    params,
    setParams,
    refundPayment,
  } = usePayments();

  return (
    <AppShell title="Payments">
      <div className="space-y-6">
        {/* Stats mini row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            label="Total Revenue"
            value={formatCurrency(284500)}
            icon={<TrendingUp className="h-5 w-5" />}
            change="+12.5%"
            changeType="positive"
          />
          <StatCard
            label="Completed"
            value={398}
            icon={<CheckCircle className="h-5 w-5" />}
            change="96.6% rate"
            changeType="positive"
          />
          <StatCard
            label="Refunded"
            value={formatCurrency(8200)}
            icon={<RefreshCcw className="h-5 w-5" />}
          />
          <StatCard
            label="Total Txns"
            value={412}
            icon={<CreditCard className="h-5 w-5" />}
          />
        </div>

        <Card>
          <PaymentPageHeader />
          <div className="mb-4">
            <PaymentFilters
              search={(params.search as string) ?? ""}
              status={(params.status as string) ?? ""}
              onSearchChange={(v) => setParams({ ...params, search: v, page: 1 })}
              onStatusChange={(v) => setParams({ ...params, status: v, page: 1 })}
            />
          </div>
          <PaymentTable
            payments={payments}
            isLoading={isLoading}
            total={total}
            totalPages={totalPages}
            currentPage={(params.page as number) ?? 1}
            onPageChange={(page) => setParams({ ...params, page })}
            onRefund={refundPayment}
          />
        </Card>
      </div>
    </AppShell>
  );
}
