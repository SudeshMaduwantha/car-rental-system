import { prisma } from "@/lib/prisma";

export default async function AdminCustomersPage() {
  const bookings = await prisma.booking.findMany({
    select: {
      id: true,
      customerName: true,
      customerPhone: true,
      customerEmail: true,
      totalPrice: true,
      status: true,
      createdAt: true,
      car: { select: { name: true } },
    },
    orderBy: { createdAt: "desc" },
  });

  // Aggregate customers by phone number
  const customerMap = new Map<
    string,
    {
      name: string;
      phone: string;
      email: string | null;
      totalBookings: number;
      totalSpent: number;
      lastBookingDate: Date;
      cars: string[];
      statuses: string[];
    }
  >();

  for (const b of bookings) {
    const key = b.customerPhone;
    const existing = customerMap.get(key);
    if (existing) {
      existing.totalBookings++;
      if (b.status !== "cancelled") existing.totalSpent += b.totalPrice;
      if (b.createdAt > existing.lastBookingDate) existing.lastBookingDate = b.createdAt;
      if (!existing.cars.includes(b.car.name)) existing.cars.push(b.car.name);
      if (!existing.statuses.includes(b.status)) existing.statuses.push(b.status);
    } else {
      customerMap.set(key, {
        name: b.customerName,
        phone: b.customerPhone,
        email: b.customerEmail,
        totalBookings: 1,
        totalSpent: b.status !== "cancelled" ? b.totalPrice : 0,
        lastBookingDate: b.createdAt,
        cars: [b.car.name],
        statuses: [b.status],
      });
    }
  }

  const customers = Array.from(customerMap.values()).sort(
    (a, b) => b.lastBookingDate.getTime() - a.lastBookingDate.getTime()
  );

  const totalRevenue = customers.reduce((s, c) => s + c.totalSpent, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-gray-900">👥 Customers</h1>
          <p className="text-gray-500 mt-1">Unique customers derived from booking records.</p>
        </div>
        <a
          href="/api/admin/export-bookings"
          download
          className="shrink-0 flex items-center gap-2 bg-emerald-600 text-white px-4 py-2.5 rounded-xl font-bold text-sm hover:bg-emerald-700 transition"
        >
          Export Bookings CSV
        </a>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          { label: "Total Customers",   value: customers.length,                              icon: "👤", color: "bg-blue-50 text-blue-700"     },
          { label: "Total Revenue",     value: `Rs. ${totalRevenue.toLocaleString()}`,         icon: "💰", color: "bg-green-50 text-green-700"   },
          { label: "Total Bookings",    value: bookings.length,                                icon: "📋", color: "bg-purple-50 text-purple-700" },
          { label: "Avg Spend/Customer", value: customers.length ? `Rs. ${Math.round(totalRevenue / customers.length).toLocaleString()}` : "—", icon: "📊", color: "bg-yellow-50 text-yellow-700" },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-xl mb-3 ${s.color}`}>
              {s.icon}
            </div>
            <p className="text-xs font-bold text-gray-400 uppercase tracking-wide">{s.label}</p>
            <p className="text-2xl font-black text-gray-900 mt-1">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Customer table */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="p-5 border-b border-gray-100">
          <h2 className="text-lg font-black text-gray-900">All Customers ({customers.length})</h2>
        </div>

        {customers.length === 0 ? (
          <div className="p-12 text-center text-gray-400">
            <div className="text-4xl mb-3">👥</div>
            <p className="font-semibold">No customers yet</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wide">
                <tr>
                  <th className="px-5 py-3 text-left font-bold">Customer</th>
                  <th className="px-5 py-3 text-left font-bold">Contact</th>
                  <th className="px-5 py-3 text-left font-bold">Bookings</th>
                  <th className="px-5 py-3 text-left font-bold">Total Spent</th>
                  <th className="px-5 py-3 text-left font-bold">Cars Rented</th>
                  <th className="px-5 py-3 text-left font-bold">Last Booking</th>
                  <th className="px-5 py-3 text-left font-bold">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {customers.map((c) => (
                  <tr key={c.phone} className="hover:bg-gray-50/50 transition">
                    <td className="px-5 py-4">
                      <p className="font-bold text-gray-900">{c.name}</p>
                      {c.email && <p className="text-xs text-gray-400 mt-0.5">{c.email}</p>}
                    </td>
                    <td className="px-5 py-4 text-gray-600">{c.phone}</td>
                    <td className="px-5 py-4">
                      <span className="bg-purple-100 text-purple-700 font-bold px-2.5 py-1 rounded-lg text-xs">
                        {c.totalBookings} booking{c.totalBookings !== 1 ? "s" : ""}
                      </span>
                    </td>
                    <td className="px-5 py-4 font-bold text-blue-600">
                      Rs. {c.totalSpent.toLocaleString()}
                    </td>
                    <td className="px-5 py-4 text-gray-500 text-xs">
                      {c.cars.slice(0, 3).join(", ")}
                      {c.cars.length > 3 && ` +${c.cars.length - 3} more`}
                    </td>
                    <td className="px-5 py-4 text-gray-500 text-xs">
                      {c.lastBookingDate.toLocaleDateString("en-GB")}
                    </td>
                    <td className="px-5 py-4">
                      <a
                        href={`/bookings?phone=${encodeURIComponent(c.phone)}`}
                        target="_blank"
                        className="text-xs font-bold text-blue-600 hover:text-blue-800 hover:underline"
                      >
                        View History →
                      </a>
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
