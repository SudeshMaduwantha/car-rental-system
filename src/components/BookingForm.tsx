"use client";

import { createBooking } from "@/app/actions/bookingActions";
import { validateCoupon } from "@/app/actions/couponActions";
import { useState, useRef } from "react";

interface BookingFormProps {
  carId: string;
  carName: string;
  pricePerDay: number;
  mileageLimitPerDay?: number | null;
  extraChargePerKm?: number | null;
  weekendSurchargePercent?: number;
}

export default function BookingForm({ carId, carName, pricePerDay, mileageLimitPerDay, extraChargePerKm, weekendSurchargePercent = 0 }: BookingFormProps) {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [licenseUrl, setLicenseUrl] = useState("");
  const [licenseUploading, setLicenseUploading] = useState(false);
  const licenseInputRef = useRef<HTMLInputElement>(null);
  const [couponInput, setCouponInput] = useState("");
  const [couponValidating, setCouponValidating] = useState(false);
  const [couponError, setCouponError] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<{ code: string; discountPercent: number } | null>(null);

  // Days & total price live calculate (with weekend surcharge)
  const days =
    startDate && endDate
      ? Math.max(
          0,
          Math.ceil(
            (new Date(endDate).getTime() - new Date(startDate).getTime()) /
              (1000 * 60 * 60 * 24)
          )
        )
      : 0;

  // Count weekend days (Sat=6, Sun=0)
  let weekendDays = 0;
  let weekdayDays = 0;
  if (startDate && endDate && days > 0) {
    const start = new Date(startDate);
    for (let i = 0; i < days; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const dow = d.getDay();
      if (dow === 0 || dow === 6) weekendDays++;
      else weekdayDays++;
    }
  } else {
    weekdayDays = days;
  }

  const weekdayRate = pricePerDay;
  const weekendRate = pricePerDay + Math.ceil(pricePerDay * weekendSurchargePercent / 100);
  const totalPrice = weekdayDays * weekdayRate + weekendDays * weekendRate;
  const surchargeTotal = weekendDays * Math.ceil(pricePerDay * weekendSurchargePercent / 100);
  const discountAmount = appliedCoupon ? Math.ceil(totalPrice * appliedCoupon.discountPercent / 100) : 0;
  const finalTotal = Math.max(0, totalPrice - discountAmount);
  const depositAmount = Math.ceil(finalTotal * 0.30);
  const balanceAmount = finalTotal - depositAmount;

  // Today's date — past dates select karanna denna epa
  const today = new Date().toISOString().split("T")[0];

  async function handleLicenseUpload(file: File) {
    setLicenseUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/upload", { method: "POST", body: fd });
      if (!res.ok) throw new Error("Upload failed");
      const { url } = await res.json();
      setLicenseUrl(url as string);
    } catch {
      setError("License image upload failed. Please try again.");
    } finally {
      setLicenseUploading(false);
    }
  }

  async function handleApplyCoupon() {
    if (!couponInput.trim()) return;
    setCouponValidating(true);
    setCouponError("");
    try {
      const result = await validateCoupon(couponInput.trim().toUpperCase());
      setAppliedCoupon({ code: couponInput.trim().toUpperCase(), discountPercent: result.discountPercent });
    } catch (e: unknown) {
      setCouponError(e instanceof Error ? e.message : "Invalid coupon code");
      setAppliedCoupon(null);
    } finally {
      setCouponValidating(false);
    }
  }

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError("");
    try {
      await createBooking(formData);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <form action={handleSubmit} className="space-y-4">
      {/* Hidden car ID */}
      <input type="hidden" name="carId" value={carId} />

      <h2 className="text-xl font-black text-gray-800 mb-4">Book This Car</h2>

      {/* Customer Name */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Full Name *</label>
        <input
          type="text"
          name="customerName"
          required
          placeholder="Kamal Perera"
          className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Phone Number *</label>
        <input
          type="tel"
          name="customerPhone"
          required
          placeholder="07X XXX XXXX"
          className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Email (optional)</label>
        <input
          type="email"
          name="customerEmail"
          placeholder="kamal@email.com"
          className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
        />
      </div>

      {/* License Upload */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">
          Driver&apos;s License <span className="text-gray-400 font-normal">(photo or scan)</span>
        </label>
        <div
          onClick={() => licenseInputRef.current?.click()}
          onDragOver={(e) => e.preventDefault()}
          onDrop={(e) => {
            e.preventDefault();
            const file = e.dataTransfer.files[0];
            if (file) handleLicenseUpload(file);
          }}
          className={`relative border-2 border-dashed rounded-xl p-4 cursor-pointer transition-colors text-center ${
            licenseUrl ? "border-green-300 bg-green-50" : "border-gray-200 hover:border-blue-300 bg-gray-50"
          }`}
        >
          {licenseUploading ? (
            <p className="text-sm text-gray-500 font-semibold">Uploading...</p>
          ) : licenseUrl ? (
            <div className="flex flex-col items-center gap-2">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={licenseUrl} alt="License preview" className="h-20 object-contain rounded-lg" />
              <p className="text-xs text-green-700 font-bold">✓ License uploaded</p>
              <button type="button" onClick={(e) => { e.stopPropagation(); setLicenseUrl(""); }}
                className="text-xs text-red-500 hover:underline">Remove</button>
            </div>
          ) : (
            <>
              <p className="text-2xl mb-1">🪪</p>
              <p className="text-sm text-gray-500 font-semibold">Click or drag license image here</p>
              <p className="text-xs text-gray-400">PNG, JPG up to 5 MB</p>
            </>
          )}
          <input
            ref={licenseInputRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) handleLicenseUpload(file);
            }}
          />
        </div>
        <input type="hidden" name="licenseImageUrl" value={licenseUrl} />
      </div>

      {/* Coupon Code */}
      <div>
        <label className="block text-sm font-bold text-gray-700 mb-1">Coupon Code (optional)</label>
        {appliedCoupon ? (
          <div className="flex items-center justify-between bg-green-50 border border-green-300 rounded-xl px-4 py-3">
            <span className="text-green-700 font-bold text-sm">
              ✅ &quot;{appliedCoupon.code}&quot; — {appliedCoupon.discountPercent}% off (Rs. {discountAmount.toLocaleString()} saved)
            </span>
            <button
              type="button"
              onClick={() => { setAppliedCoupon(null); setCouponInput(""); setCouponError(""); }}
              className="text-red-500 hover:text-red-700 text-xs font-bold ml-3"
            >
              Remove
            </button>
          </div>
        ) : (
          <div className="flex gap-2">
            <input
              type="text"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
              placeholder="Enter coupon code"
              className="flex-1 border border-gray-300 rounded-xl p-3 text-gray-900 uppercase focus:ring-2 focus:ring-blue-500 outline-none text-sm"
              onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); handleApplyCoupon(); } }}
            />
            <button
              type="button"
              onClick={handleApplyCoupon}
              disabled={couponValidating || !couponInput.trim()}
              className="bg-indigo-600 text-white px-4 rounded-xl font-bold text-sm hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed shrink-0"
            >
              {couponValidating ? "..." : "Apply"}
            </button>
          </div>
        )}
        {couponError && (
          <p className="text-red-600 text-xs font-semibold mt-1">{couponError}</p>
        )}
        <input type="hidden" name="couponCode" value={appliedCoupon?.code ?? ""} />
        <input type="hidden" name="discountAmount" value={discountAmount} />
      </div>

      {/* Dates */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Pick-up Date *</label>
          <input
            type="date"
            name="startDate"
            required
            min={today}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Return Date *</label>
          <input
            type="date"
            name="endDate"
            required
            min={startDate || today}
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full border border-gray-300 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>
      </div>

      {/* Mileage Info */}
      {mileageLimitPerDay && (
        <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm">
          <p className="font-bold text-amber-800 mb-0.5">📍 Mileage Limit</p>
          <p className="text-amber-700">
            {mileageLimitPerDay.toLocaleString()} km/day included.
            {extraChargePerKm ? (
              <> Extra km charged at <strong>Rs. {extraChargePerKm}/km</strong>.</>
            ) : null}
          </p>
        </div>
      )}

      {/* Price Summary */}
      {days > 0 && (
        <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 space-y-2">
          {/* Weekday rate line */}
          {weekdayDays > 0 && (
            <div className="flex justify-between text-sm text-gray-600">
              <span>Rs. {weekdayRate.toLocaleString()} × {weekdayDays} weekday{weekdayDays > 1 ? "s" : ""}</span>
              <span className="font-bold text-gray-900">Rs. {(weekdayDays * weekdayRate).toLocaleString()}</span>
            </div>
          )}
          {/* Weekend rate line */}
          {weekendDays > 0 && (
            <div className="flex justify-between text-sm text-orange-600">
              <span>Rs. {weekendRate.toLocaleString()} × {weekendDays} weekend day{weekendDays > 1 ? "s" : ""} (+{weekendSurchargePercent}%)</span>
              <span className="font-bold">Rs. {(weekendDays * weekendRate).toLocaleString()}</span>
            </div>
          )}
          {/* Show single line when no weekend surcharge or no split needed */}
          {weekendSurchargePercent === 0 && (
            <div className="flex justify-between text-sm text-gray-600">
              <span>Rs. {pricePerDay.toLocaleString()} × {days} day{days > 1 ? "s" : ""}</span>
              <span className="font-bold text-gray-900">Rs. {totalPrice.toLocaleString()}</span>
            </div>
          )}
          {surchargeTotal > 0 && (
            <div className="flex justify-between text-xs text-orange-500">
              <span>Weekend surcharge included</span>
              <span>+Rs. {surchargeTotal.toLocaleString()}</span>
            </div>
          )}
          {discountAmount > 0 && (
            <div className="flex justify-between text-sm text-green-700">
              <span className="font-bold">🏷 Coupon discount ({appliedCoupon?.discountPercent}%)</span>
              <span className="font-bold">− Rs. {discountAmount.toLocaleString()}</span>
            </div>
          )}
          <div className="border-t border-blue-100 pt-2 space-y-1">
            <div className="flex justify-between text-sm">
              <span className="text-orange-700 font-bold">⬆ Advance (30%)</span>
              <span className="font-black text-orange-600">Rs. {depositAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-500 font-semibold">Balance (on pickup)</span>
              <span className="font-bold text-gray-700">Rs. {balanceAmount.toLocaleString()}</span>
            </div>
          </div>
          <div className="flex justify-between font-black text-blue-600 text-lg border-t border-blue-200 pt-2">
            <span>Total</span>
            <span>Rs. {finalTotal.toLocaleString()}</span>
          </div>
        </div>
      )}

      {/* Error */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm font-semibold">
          {error}
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading || days === 0}
        className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition shadow-xl shadow-blue-100 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        {loading ? "Processing..." : `Confirm Booking — Rs. ${finalTotal.toLocaleString()}`}
      </button>
    </form>
  );
}
