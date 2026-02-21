"use client";

import { useState } from "react";
import { updateBookingStatus } from "@/app/actions/bookingActions";
import { useRouter } from "next/navigation";

const STATUSES = ["pending", "confirmed", "active", "completed", "cancelled"];

const STATUS_STYLE: Record<string, string> = {
  pending:   "bg-yellow-100 text-yellow-700 border-yellow-200",
  confirmed: "bg-green-100 text-green-700 border-green-200",
  active:    "bg-blue-100 text-blue-700 border-blue-200",
  completed: "bg-gray-100 text-gray-600 border-gray-200",
  cancelled: "bg-red-100 text-red-600 border-red-200",
};

export default function BookingStatusSelect({
  bookingId,
  currentStatus,
}: {
  bookingId: string;
  currentStatus: string;
}) {
  const [status, setStatus] = useState(currentStatus);
  const [saving, setSaving] = useState(false);
  const router = useRouter();

  async function handleChange(newStatus: string) {
    setSaving(true);
    try {
      await updateBookingStatus(bookingId, newStatus);
      setStatus(newStatus);
      router.refresh();
    } catch (e) {
      console.error(e);
    } finally {
      setSaving(false);
    }
  }

  return (
    <select
      value={status}
      onChange={(e) => handleChange(e.target.value)}
      disabled={saving}
      className={`text-xs font-bold px-2.5 py-1.5 rounded-lg border cursor-pointer capitalize outline-none disabled:opacity-50 ${STATUS_STYLE[status] ?? "bg-gray-100 text-gray-600 border-gray-200"}`}
    >
      {STATUSES.map((s) => (
        <option key={s} value={s} className="bg-white text-gray-900 font-semibold">
          {s.charAt(0).toUpperCase() + s.slice(1)}
        </option>
      ))}
    </select>
  );
}
