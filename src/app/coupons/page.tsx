"use client";

import { useState } from "react";
import { AppShell } from "@/components/layout";
import { Card } from "@/components/ui";
import {
  CouponTable,
  CouponFormModal,
  CouponPageHeader,
} from "@/components/coupons";
import { useCoupons } from "@/hooks";
import { couponService } from "@/lib/api/services";
import toast from "react-hot-toast";
import type { Coupon } from "@/types";
import type { CouponInput } from "@/lib/validations";

export default function CouponsPage() {
  const {
    data: coupons,
    isLoading,
    total,
    totalPages,
    params,
    setParams,
    refetch,
    deleteCoupon,
    toggleCoupon,
  } = useCoupons();

  const [editCoupon, setEditCoupon] = useState<Coupon | undefined>();
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAdd = () => {
    setEditCoupon(undefined);
    setIsModalOpen(true);
  };

  const handleEdit = (coupon: Coupon) => {
    setEditCoupon(coupon);
    setIsModalOpen(true);
  };

  const handleSubmit = async (data: CouponInput) => {
    try {
      if (editCoupon) {
        await couponService.update(editCoupon._id, data);
        toast.success("Coupon updated");
      } else {
        await couponService.create(data);
        toast.success("Coupon created");
      }
      setIsModalOpen(false);
      refetch();
    } catch {
      toast.error("Failed to save coupon");
      throw new Error("Submit failed");
    }
  };

  return (
    <AppShell title="Coupons">
      <Card>
        <CouponPageHeader onAdd={handleAdd} />
        <CouponTable
          coupons={coupons}
          isLoading={isLoading}
          total={total}
          totalPages={totalPages}
          currentPage={(params.page as number) ?? 1}
          onPageChange={(page) => setParams({ ...params, page })}
          onEdit={handleEdit}
          onDelete={deleteCoupon}
          onToggle={toggleCoupon}
        />
      </Card>

      <CouponFormModal
        coupon={editCoupon}
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
      />
    </AppShell>
  );
}
