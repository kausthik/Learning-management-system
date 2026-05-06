"use client";

import { Search, RefreshCcw, CreditCard } from "lucide-react";
import {
  Badge,
  Button,
  CardHeader,
  ConfirmDialog,
  EmptyState,
  Input,
  PageLoader,
  Pagination,
  Select,
} from "@/components/ui";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import type { Payment } from "@/types";
import { useState } from "react";

function PaymentStatusBadge({ status }: { status: Payment["status"] }) {
  const map: Record<Payment["status"], "success" | "warning" | "danger" | "default"> = {
    completed: "success",
    pending: "warning",
    failed: "danger",
    refunded: "default",
  };
  return <Badge variant={map[status]}>{status}</Badge>;
}

interface PaymentFiltersProps {
  search: string;
  status: string;
  onSearchChange: (v: string) => void;
  onStatusChange: (v: string) => void;
}

export function PaymentFilters({
  search,
  status,
  onSearchChange,
  onStatusChange,
}: PaymentFiltersProps) {
  return (
    <div className="flex flex-col sm:flex-row gap-3">
      <Input
        placeholder="Search by user or transaction ID..."
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
        leftIcon={<Search className="h-4 w-4" />}
        className="sm:max-w-xs"
      />
      <Select
        value={status}
        onChange={(e) => onStatusChange(e.target.value)}
        options={[
          { label: "All statuses", value: "" },
          { label: "Completed", value: "completed" },
          { label: "Pending", value: "pending" },
          { label: "Failed", value: "failed" },
          { label: "Refunded", value: "refunded" },
        ]}
        className="sm:w-44"
      />
    </div>
  );
}

interface PaymentTableProps {
  payments: Payment[];
  isLoading: boolean;
  totalPages: number;
  currentPage: number;
  total: number;
  onPageChange: (page: number) => void;
  onRefund: (id: string) => void;
}

export function PaymentTable({
  payments,
  isLoading,
  totalPages,
  currentPage,
  total,
  onPageChange,
  onRefund,
}: PaymentTableProps) {
  const [refundId, setRefundId] = useState<string | null>(null);

  if (isLoading) return <PageLoader />;

  if (payments.length === 0)
    return (
      <EmptyState
        icon={<CreditCard className="h-6 w-6" />}
        title="No payments found"
        description="No transactions match your filters"
      />
    );

  return (
    <>
      <div className="text-xs text-slate-400 mb-3">{total} transactions</div>
      <div className="overflow-x-auto rounded-xl border border-surface-100">
        <table className="w-full text-sm">
          <thead className="bg-surface-50 border-b border-surface-100">
            <tr>
              {["Transaction", "User", "Course", "Amount", "Method", "Status", "Date", ""].map(
                (h) => (
                  <th
                    key={h}
                    className="px-4 py-3 text-left text-xs font-semibold text-slate-400 uppercase tracking-wider whitespace-nowrap"
                  >
                    {h}
                  </th>
                )
              )}
            </tr>
          </thead>
          <tbody className="divide-y divide-surface-100 bg-surface-DEFAULT">
            {payments.map((p) => (
              <tr key={p._id} className="hover:bg-surface-50 transition-colors group">
                <td className="px-4 py-3">
                  <code className="text-xs text-slate-400 font-mono">
                    {p.transactionId.slice(0, 12)}...
                  </code>
                </td>
                <td className="px-4 py-3 text-slate-300">{p.user?.name}</td>
                <td className="px-4 py-3 text-slate-400 max-w-[200px] truncate">
                  {p.course?.title}
                </td>
                <td className="px-4 py-3 font-medium text-white">
                  {formatCurrency(p.amount)}
                  {p.discountAmount > 0 && (
                    <span className="text-xs text-emerald-400 ml-1">
                      (-{formatCurrency(p.discountAmount)})
                    </span>
                  )}
                </td>
                <td className="px-4 py-3 text-slate-400 capitalize">{p.method}</td>
                <td className="px-4 py-3">
                  <PaymentStatusBadge status={p.status} />
                </td>
                <td className="px-4 py-3 text-slate-400 whitespace-nowrap text-xs">
                  {formatDateTime(p.createdAt)}
                </td>
                <td className="px-4 py-3">
                  {p.status === "completed" && (
                    <Button
                      size="sm"
                      variant="ghost"
                      leftIcon={<RefreshCcw className="h-3 w-3" />}
                      onClick={() => setRefundId(p._id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-red-400 hover:text-red-300"
                    >
                      Refund
                    </Button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={onPageChange}
      />

      <ConfirmDialog
        isOpen={!!refundId}
        onClose={() => setRefundId(null)}
        onConfirm={() => {
          if (refundId) onRefund(refundId);
          setRefundId(null);
        }}
        title="Initiate Refund"
        description="This will reverse the payment. The amount will be returned to the customer."
        confirmLabel="Issue Refund"
      />
    </>
  );
}

export function PaymentPageHeader() {
  return (
    <CardHeader
      title="Payment Management"
      subtitle="Track transactions, refunds and revenue"
    />
  );
}
