import { getAllBookings } from "@/app/actions/bookingActions";
import BookingStatusSelect from "@/components/BookingStatusSelect";
import DepositToggle from "@/components/DepositToggle";

export default async function AdminBookingsPage() {
  const bookings = await getAllBookings();

  const stats = {
    total:     bookings.length,
    pending:   bookings.filter((b) => b.status === "pending").length,
    confirmed: bookings.filter((b) => b.status === "confirmed").length,
    active:    bookings.filter((b) => b.status === "active").length,
    completed: bookings.filter((b) => b.status === "completed").length,
    cancelled: bookings.filter((b) => b.status === "cancelled").length,
  };

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Bookings</h2>
          <p className="text-gray-500 text-sm mt-1">Manage all customer bookings and update statuses</p>
        </div>
        <a
          href="/api/admin/export-bookings"
          download
          className="shrink-0 flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-700 transition"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export CSV
        </a>
      </div>

      {/* Mini stats */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 sm:gap-4 mb-6">
        {[
          { label: "Total",     value: stats.total,     color: "text-gray-900" },
          { label: "Pending",   value: stats.pending,   color: "text-yellow-600" },
          { label: "Confirmed", value: stats.confirmed, color: "text-green-600" },
          { label: "Active",    value: stats.active,    color: "text-blue-600" },
          { label: "Completed", value: stats.completed, color: "text-gray-500" },
          { label: "Cancelled", value: stats.cancelled, color: "text-red-500" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-3 sm:p-5">
            <p className="text-[10px] sm:text-xs text-gray-400 font-bold uppercase">{s.label}</p>
            <p className={`text-xl sm:text-3xl font-black mt-1 ${s.color}`}>{s.value}</p>
          </div>
        ))}
      </div>

      {/* Bookings Table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        {bookings.length === 0 ? (
          <div className="p-16 text-center text-gray-400 font-semibold">No bookings yet.</div>
        ) : (
          <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr className="text-left text-xs text-gray-400 font-bold uppercase">
                <th className="px-6 py-4">Customer</th>
                <th className="px-6 py-4">Car</th>
                <th className="px-6 py-4">Pick-up</th>
                <th className="px-6 py-4">Return</th>
                <th className="px-6 py-4">Total</th>
                <th className="px-6 py-4">Deposit</th>
                <th className="px-6 py-4">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-gray-50 transition">
                  <td className="px-6 py-4">
                    <p className="font-bold text-gray-900">{b.customerName}</p>
                    <p className="text-gray-400 text-xs">{b.customerPhone}</p>
                    {b.customerEmail && <p className="text-gray-400 text-xs">{b.customerEmail}</p>}
                    {b.licenseImageUrl && (
                      <a
                        href={b.licenseImageUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[10px] text-blue-600 font-bold hover:underline"
                      >
                        🪪 View License
                      </a>
                    )}
                  </td>
                  <td className="px-6 py-4 text-gray-700 font-semibold">{b.car.name}</td>
                  <td className="px-6 py-4 text-gray-600">
                    {new Date(b.startDate).toLocaleDateString("en-LK")}
                  </td>
                  <td className="px-6 py-4 text-gray-600">
                    {new Date(b.endDate).toLocaleDateString("en-LK")}
                  </td>
                  <td className="px-6 py-4 font-black text-blue-600">
                    Rs. {b.totalPrice.toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    <DepositToggle
                      bookingId={b.id}
                      depositPaid={b.depositPaid}
                      depositAmount={b.depositAmount}
                    />
                  </td>
                  <td className="px-6 py-4">
                    <BookingStatusSelect bookingId={b.id} currentStatus={b.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </div>
    </div>
  );
}
