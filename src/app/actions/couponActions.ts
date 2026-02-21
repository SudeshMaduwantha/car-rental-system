"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

// =====================================
// VALIDATE & RETURN COUPON
// Returns { discountPercent } on success or throws
// =====================================
export async function validateCoupon(code: string): Promise<{ discountPercent: number }> {
  const coupon = await prisma.coupon.findUnique({ where: { code: code.trim().toUpperCase() } });
  if (!coupon || !coupon.isActive) throw new Error("Invalid or inactive coupon code.");
  if (coupon.usedCount >= coupon.maxUses) throw new Error("This coupon has reached its usage limit.");
  if (coupon.expiresAt && new Date(coupon.expiresAt) < new Date()) throw new Error("This coupon has expired.");
  return { discountPercent: coupon.discountPercent };
}

// =====================================
// INCREMENT COUPON USE (called after successful booking)
// =====================================
export async function incrementCouponUse(code: string) {
  await prisma.coupon.update({
    where: { code: code.trim().toUpperCase() },
    data: { usedCount: { increment: 1 } },
  });
}

// =====================================
// CREATE COUPON (Admin)
// =====================================
export async function createCoupon(formData: FormData) {
  const code            = (formData.get("code") as string).trim().toUpperCase();
  const discountPercent = parseInt(formData.get("discountPercent") as string);
  const maxUses         = parseInt(formData.get("maxUses") as string) || 100;
  const expiresAtRaw    = formData.get("expiresAt") as string;
  const expiresAt       = expiresAtRaw ? new Date(expiresAtRaw) : null;

  if (!code || isNaN(discountPercent) || discountPercent < 1 || discountPercent > 100) {
    throw new Error("Invalid coupon data.");
  }

  await prisma.coupon.create({
    data: { code, discountPercent, maxUses, expiresAt },
  });
  revalidatePath("/admin/coupons");
}

// =====================================
// GET ALL COUPONS (Admin)
// =====================================
export async function getAllCoupons() {
  return prisma.coupon.findMany({ orderBy: { createdAt: "desc" } });
}

// =====================================
// TOGGLE COUPON ACTIVE (Admin)
// =====================================
export async function toggleCoupon(id: string, isActive: boolean) {
  await prisma.coupon.update({ where: { id }, data: { isActive } });
  revalidatePath("/admin/coupons");
}

// =====================================
// DELETE COUPON (Admin)
// =====================================
export async function deleteCoupon(id: string) {
  await prisma.coupon.delete({ where: { id } });
  revalidatePath("/admin/coupons");
}
