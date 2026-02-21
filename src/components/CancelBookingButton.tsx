"use client";

import { useState } from "react";
import { cancelBooking } from "@/app/actions/bookingActions";
import { useRouter } from "next/navigation";

export default function CancelBookingButton({ bookingId }: { bookingId: string }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [cancelled, setCancelled] = useState(false);
  const router = useRouter();

  async function handleCancel() {
    if (!confirm("Are you sure you want to cancel this booking?")) return;
    setLoading(true);
    setError("");
    try {
      await cancelBooking(bookingId);
      setCancelled(true);
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed to cancel booking.");
    } finally {
      setLoading(false);
    }
  }

  if (cancelled) {
    return (
      <span className="text-xs font-bold text-gray-400 italic">Cancelled</span>
    );
  }

  return (
    <div>
      <button
        onClick={handleCancel}
        disabled={loading}
        className="text-xs font-bold text-red-600 border border-red-200 px-3 py-1.5 rounded-lg hover:bg-red-50 transition disabled:opacity-50"
      >
        {loading ? "Cancelling..." : "Cancel Booking"}
      </button>
      {error && <p className="text-xs text-red-600 mt-1">{error}</p>}
    </div>
  );
}
