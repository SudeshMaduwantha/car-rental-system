import { getBookingsByPhone } from "@/app/actions/bookingActions";
import CancelBookingButton from "@/components/CancelBookingButton";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "My Bookings",
  description: "View and manage your car rental bookings with CarRent SL.",
  robots: { index: false, follow: false },
};

interface MyBookingsProps {
  searchParams: Promise<{ phone?: string }>;
}

const STATUS_STYLE: Record<string, { bg: string; text: string; label: string }> = {
  confirmed:  { bg: "bg-green-100",  text: "text-green-700",  label: "Confirmed" },
  pending:    { bg: "bg-yellow-100", text: "text-yellow-700", label: "Pending" },
  cancelled:  { bg: "bg-red-100",    text: "text-red-600",    label: "Cancelled" },
  active:     { bg: "bg-blue-100",   text: "text-blue-700",   label: "Active" },
  completed:  { bg: "bg-gray-100",   text: "text-gray-600",   label: "Completed" },
};

export default async function MyBookingsPage({ searchParams }: MyBookingsProps) {
  const { phone } = await searchParams;
  const bookings = phone ? await getBookingsByPhone(phone) : [];

  // Computed stats
  const now = new Date();
  const activeBookings    = bookings.filter((b) => b.status === "active" || (b.status === "confirmed" && new Date(b.startDate) <= now && new Date(b.endDate) >= now));
  const upcomingBookings  = bookings.filter((b) => b.status === "confirmed" && new Date(b.startDate) > now);
  const pastBookings      = bookings.filter((b) => b.status === "completed" || new Date(b.endDate) < now);
  const totalSpent        = bookings.filter((b) => b.status !== "cancelled").reduce((s, b) => s + b.totalPrice, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-6">
      <div className="max-w-3xl mx-auto">

        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="text-sm text-blue-600 font-semibold hover:underline">← Back to Home</Link>
          <h1 className="text-3xl font-black text-gray-900 mt-3">My Dashboard</h1>
          <p className="text-gray-500 text-sm mt-1">View and manage your bookings with CarRent SL.</p>
        </div>

        {/* Phone lookup form */}
        <form method="GET" className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-8">
          <label className="block text-sm font-bold text-gray-700 mb-2">Your Phone Number</label>
          <div className="flex gap-3">
            <input
              name="phone"
              type="tel"
              defaultValue={phone ?? ""}
              required
              placeholder="077 123 4567"
              className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
            />
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition"
            >
              Search
            </button>
          </div>
        </form>

        {/* Results */}
        {phone && (
          <>
            {bookings.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-16 text-center">
                <p className="text-4xl mb-4">📭</p>
                <p className="text-gray-700 font-black text-lg">No bookings found</p>
                <p className="text-gray-400 text-sm mt-1">No bookings linked to <span className="font-bold">{phone}</span>.</p>
                <Link href="/" className="inline-block mt-4 bg-blue-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-blue-700 transition text-sm">Browse Cars →</Link>
              </div>
            ) : (
              <>
                {/* Dashboard stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {[
                    { label: "Total Bookings", value: bookings.length, color: "text-gray-900" },
                    { label: "Active / Upcoming", value: activeBookings.length + upcomingBookings.length, color: "text-blue-600" },
                    { label: "Completed", value: pastBookings.length, color: "text-green-600" },
                    { label: "Total Spent", value: `Rs. ${totalSpent.toLocaleString()}`, color: "text-orange-600" },
                  ].map((s) => (
                    <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                      <p className="text-xs text-gray-400 font-bold uppercase">{s.label}</p>
                      <p className={`text-2xl font-black mt-1 ${s.color}`}>{s.value}</p>
                    </div>
                  ))}
                </div>

                {/* Active bookings highlight */}
                {activeBookings.length + upcomingBookings.length > 0 && (
                  <div className="mb-6">
                    <h2 className="text-lg font-black text-gray-800 mb-3">🚗 Active & Upcoming</h2>
                    <div className="space-y-3">
                      {[...activeBookings, ...upcomingBookings].map((b) => (
                        <BookingCard key={b.id} b={b} highlight />
                      ))}
                    </div>
                  </div>
                )}

                {/* All bookings history */}
                <div>
                  <h2 className="text-lg font-black text-gray-800 mb-3">📋 Booking History</h2>
                  <div className="space-y-3">
                    {bookings.map((b) => (
                      <BookingCard key={b.id} b={b} highlight={false} />
                    ))}
                  </div>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
}

// ─── Booking Card Sub-component ─────────────────────────────────────────────
function BookingCard({
  b,
  highlight,
}: {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  b: any;
  highlight: boolean;
}) {
  const days = Math.ceil(
    (new Date(b.endDate).getTime() - new Date(b.startDate).getTime()) / (1000 * 60 * 60 * 24)
  );
  const canCancel = b.status !== "cancelled" && new Date(b.startDate) > new Date();
  const st = STATUS_STYLE[b.status] ?? { bg: "bg-gray-100", text: "text-gray-600", label: b.status };

  return (
    <div className={`bg-white rounded-2xl border shadow-sm p-5 ${highlight ? "border-blue-200 ring-1 ring-blue-100" : "border-gray-100"}`}>
      <div className="flex justify-between items-start mb-3">
        <div>
          <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">{b.car.brand}</p>
          <h2 className="text-base font-black text-gray-900">{b.car.name}</h2>
        </div>
        <span className={`text-xs font-bold px-2.5 py-1 rounded-full capitalize ${st.bg} ${st.text}`}>{st.label}</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm mb-3">
        <div className="p-2.5 bg-gray-50 rounded-xl">
          <p className="text-xs text-gray-400 font-bold uppercase">Pick-up</p>
          <p className="font-bold text-gray-800 text-xs">{new Date(b.startDate).toLocaleDateString("en-LK")}</p>
        </div>
        <div className="p-2.5 bg-gray-50 rounded-xl">
          <p className="text-xs text-gray-400 font-bold uppercase">Return</p>
          <p className="font-bold text-gray-800 text-xs">{new Date(b.endDate).toLocaleDateString("en-LK")}</p>
        </div>
        <div className="p-2.5 bg-gray-50 rounded-xl">
          <p className="text-xs text-gray-400 font-bold uppercase">Duration</p>
          <p className="font-bold text-gray-800 text-xs">{days} day{days !== 1 ? "s" : ""}</p>
        </div>
        <div className="p-2.5 bg-gray-50 rounded-xl">
          <p className="text-xs text-gray-400 font-bold uppercase">Total</p>
          <p className="font-black text-blue-600 text-xs">Rs. {b.totalPrice.toLocaleString()}</p>
        </div>
      </div>

      {/* Deposit info */}
      {b.depositAmount > 0 && (
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs text-gray-400">Advance (30%): <strong>Rs. {b.depositAmount.toLocaleString()}</strong></span>
          <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${b.depositPaid ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-600"}`}>
            {b.depositPaid ? "✓ Paid" : "⏳ Pending"}
          </span>
        </div>
      )}

      <div className="flex justify-between items-center">
        <p className="text-xs text-gray-300">Ref: <span className="font-mono text-gray-400">{b.id.slice(-8).toUpperCase()}</span></p>
        {canCancel && <CancelBookingButton bookingId={b.id} />}
      </div>
    </div>
  );
}

