"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Tag, Plus, Edit, Trash2, Search, Copy, Check, ToggleLeft, ToggleRight, Wand2 } from "lucide-react";
import {
  Badge,
  Button,
  CardHeader,
  ConfirmDialog,
  EmptyState,
  Input,
  Modal,
  PageLoader,
  Pagination,
  Select,
} from "@/components/ui";
import { couponSchema, type CouponInput } from "@/lib/validations";
import { formatDate, formatCurrency, generateCouponCode } from "@/lib/utils";
import type { Coupon } from "@/types";

function CouponStatusBadge({ status }: { status: Coupon["status"] }) {
  const map: Record<Coupon["status"], "success" | "danger" | "warning"> = {
    active: "success",
    inactive: "warning",
    expired: "danger",
  };
  return <Badge variant={map[status]}>{status}</Badge>;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);
  const handleCopy = () => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button
      onClick={handleCopy}
      className="p-1 rounded text-slate-500 hover:text-white transition-colors"
      title="Copy code"
    >
      {copied ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
    </button>
  );
}

interface CouponFormModalProps {
  coupon?: Coupon;
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: CouponInput) => Promise<void>;
}

export function CouponFormModal({ coupon, isOpen, onClose, onSubmit }: CouponFormModalProps) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<CouponInput>({
    resolver: zodResolver(couponSchema),
    defaultValues: coupon
      ? {
          code: coupon.code,
          description: coupon.description,
          discountType: coupon.discountType,
          discountValue: coupon.discountValue,
          minOrderAmount: coupon.minOrderAmount,
          maxUsageLimit: coupon.maxUsageLimit,
          expiresAt: coupon.expiresAt.split("T")[0],
        }
      : { discountType: "percentage" },
  });

  const discountType = watch("discountType");

  const handleClose = () => {
    reset();
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title={coupon ? "Edit Coupon" : "Create Coupon"}
      size="lg"
    >
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="relative">
          <Input
            label="Coupon Code"
            placeholder="SAVE20"
            error={errors.code?.message}
            {...register("code")}
          />
          <button
            type="button"
            onClick={() => setValue("code", generateCouponCode())}
            className="absolute right-0 top-0 flex items-center gap-1 text-xs text-primary-400 hover:text-primary-300 transition-colors"
          >
            <Wand2 className="h-3 w-3" /> Generate
          </button>
        </div>

        <Input
          label="Description"
          placeholder="Get 20% off on all courses"
          error={errors.description?.message}
          {...register("description")}
        />

        <div className="grid grid-cols-2 gap-4">
          <Select
            label="Discount Type"
            options={[
              { label: "Percentage (%)", value: "percentage" },
              { label: "Fixed Amount (₹)", value: "fixed" },
            ]}
            {...register("discountType")}
          />
          <Input
            label={discountType === "percentage" ? "Discount %" : "Discount ₹"}
            type="number"
            placeholder={discountType === "percentage" ? "20" : "500"}
            error={errors.discountValue?.message}
            {...register("discountValue", { valueAsNumber: true })}
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Min Order Amount (₹)"
            type="number"
            placeholder="0"
            {...register("minOrderAmount", { valueAsNumber: true })}
          />
          <Input
            label="Max Usage Limit"
            type="number"
            placeholder="100"
            error={errors.maxUsageLimit?.message}
            {...register("maxUsageLimit", { valueAsNumber: true })}
          />
        </div>

        <Input
          label="Expiry Date"
          type="date"
          error={errors.expiresAt?.message}
          {...register("expiresAt")}
        />

        <div className="flex gap-3 justify-end pt-2">
          <Button variant="ghost" type="button" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {coupon ? "Save Changes" : "Create Coupon"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}

interface CouponTableProps {
  coupons: Coupon[];
  isLoading: boolean;
  totalPages: number;
  currentPage: number;
  total: number;
  onPageChange: (page: number) => void;
  onEdit: (coupon: Coupon) => void;
  onDelete: (id: string) => void;
  onToggle: (id: string) => void;
}

export function CouponTable({
  coupons,
  isLoading,
  totalPages,
  currentPage,
  total,
  onPageChange,
  onEdit,
  onDelete,
  onToggle,
}: CouponTableProps) {
  const [deleteId, setDeleteId] = useState<string | null>(null);

  if (isLoading) return <PageLoader />;

  if (coupons.length === 0)
    return (
      <EmptyState
        icon={<Tag className="h-6 w-6" />}
        title="No coupons found"
        description="Create your first coupon to offer discounts"
      />
    );

  return (
    <>
      <div className="text-xs text-slate-400 mb-3">{total} coupons</div>
      <div className="overflow-x-auto rounded-xl border border-surface-100">
        <table className="w-full text-sm">
          <thead className="bg-surface-50 border-b border-surface-100">
            <tr>
              {["Code", "Description", "Discount", "Usage", "Expires", "Status", "Actions"].map(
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
            {coupons.map((coupon) => (
              <tr key={coupon._id} className="hover:bg-surface-50 transition-colors group">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1">
                    <code className="font-mono font-bold text-primary-400">{coupon.code}</code>
                    <CopyButton text={coupon.code} />
                  </div>
                </td>
                <td className="px-4 py-3 text-slate-400 max-w-[180px] truncate">
                  {coupon.description}
                </td>
                <td className="px-4 py-3 font-medium text-white">
                  {coupon.discountType === "percentage"
                    ? `${coupon.discountValue}%`
                    : formatCurrency(coupon.discountValue)}
                </td>
                <td className="px-4 py-3 text-slate-400">
                  {coupon.usedCount} / {coupon.maxUsageLimit}
                </td>
                <td className="px-4 py-3 text-slate-400 whitespace-nowrap text-xs">
                  {formatDate(coupon.expiresAt)}
                </td>
                <td className="px-4 py-3">
                  <CouponStatusBadge status={coupon.status} />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => onEdit(coupon)}
                      className="p-1.5 rounded-lg hover:bg-surface-100 text-slate-400 hover:text-white transition-colors"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => onToggle(coupon._id)}
                      className="p-1.5 rounded-lg hover:bg-surface-100 text-slate-400 hover:text-amber-400 transition-colors"
                      title={coupon.status === "active" ? "Deactivate" : "Activate"}
                    >
                      {coupon.status === "active" ? (
                        <ToggleRight className="h-3.5 w-3.5" />
                      ) : (
                        <ToggleLeft className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => setDeleteId(coupon._id)}
                      className="p-1.5 rounded-lg hover:bg-red-500/10 text-slate-400 hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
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
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={() => {
          if (deleteId) onDelete(deleteId);
          setDeleteId(null);
        }}
        title="Delete Coupon"
        description="This coupon will no longer be usable by anyone."
        confirmLabel="Delete Coupon"
      />
    </>
  );
}

export function CouponPageHeader({ onAdd }: { onAdd: () => void }) {
  return (
    <CardHeader
      title="Coupon Management"
      subtitle="Create and manage discount coupons"
      action={
        <Button leftIcon={<Plus className="h-4 w-4" />} onClick={onAdd}>
          New Coupon
        </Button>
      }
    />
  );
}
