"use client";

import { useState } from "react";
import { markDepositPaid } from "@/app/actions/bookingActions";
import { useRouter } from "next/navigation";

export default function DepositToggle({
  bookingId,
  depositPaid: initialPaid,
  depositAmount,
}: {
  bookingId: string;
  depositPaid: boolean;
  depositAmount: number;
}) {
  const [paid, setPaid] = useState(initialPaid);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  async function toggle() {
    setSaving(true);
    try {
      await markDepositPaid(bookingId, !paid);
      setPaid((p) => !p);
      router.refresh();
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="flex flex-col gap-1">
      <span className="text-xs font-black text-gray-700">Rs. {depositAmount.toLocaleString()}</span>
      <button
        onClick={toggle}
        disabled={saving}
        className={`text-[10px] font-bold px-2 py-1 rounded-lg border transition disabled:opacity-50 ${
          paid
            ? "bg-green-50 text-green-700 border-green-200"
            : "bg-orange-50 text-orange-600 border-orange-200 hover:bg-orange-100"
        }`}
      >
        {paid ? "✓ Paid" : "⏳ Pending"}
      </button>
    </div>
  );
}
