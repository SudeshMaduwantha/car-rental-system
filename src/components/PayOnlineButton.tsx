"use client";

import { useState } from "react";

interface PayOnlineButtonProps {
  bookingId: string;
  depositAmount: number;
  paymentStatus: string;
  depositPaid: boolean;
}

export default function PayOnlineButton({
  bookingId,
  depositAmount,
  paymentStatus,
  depositPaid,
}: PayOnlineButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Already paid — show badge only
  if (paymentStatus === "paid" || depositPaid) {
    return (
      <span className="inline-flex items-center gap-1.5 bg-emerald-100 text-emerald-700 font-bold px-4 py-2 rounded-xl text-sm">
        ✅ Advance Paid Online
      </span>
    );
  }

  async function handlePay() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/stripe/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ bookingId }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.error === "Stripe not configured") {
          setError("Online payments are not yet configured. Please pay the advance in person.");
        } else {
          setError(data.error ?? "Could not create payment session.");
        }
        setLoading(false);
        return;
      }
      window.location.href = data.url;
    } catch {
      setError("Network error. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="space-y-2">
      <button
        onClick={handlePay}
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 bg-violet-600 text-white py-3 rounded-2xl font-bold text-base hover:bg-violet-700 transition disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? (
          <>
            <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
            </svg>
            Redirecting to payment...
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
            </svg>
            Pay Advance Online — Rs. {depositAmount.toLocaleString()}
          </>
        )}
      </button>
      {error && <p className="text-red-600 text-sm font-semibold text-center">{error}</p>}
    </div>
  );
}
