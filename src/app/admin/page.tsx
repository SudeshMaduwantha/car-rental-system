import { prisma } from "@/lib/prisma";
import Link from "next/link";
import RevenueChart from "@/components/RevenueChart";

export default async function AdminDashboard() {
  // ── Core metrics ───────────────────────────────────────────────
  const [
    totalCars,
    availableCars,
    totalBookings,
    pendingBookings,
    confirmedBookings,
    activeBookings,
    completedBookings,
    cancelledBookings,
    allBookings,
    recentBookings,
    paidDeposits,
  ] = await Promise.all([
    prisma.car.count(),
    prisma.car.count({ where: { isAvailable: true } }),
    prisma.booking.count(),
    prisma.booking.count({ where: { status: "pending" } }),
    prisma.booking.count({ where: { status: "confirmed" } }),
    prisma.booking.count({ where: { status: "active" } }),
    prisma.booking.count({ where: { status: "completed" } }),
    prisma.booking.count({ where: { status: "cancelled" } }),
    prisma.booking.findMany({
      select: { totalPrice: true, createdAt: true, status: true },
    }),
    prisma.booking.findMany({
      include: { car: true },
      orderBy: { createdAt: "desc" },
      take: 5,
    }),
    prisma.booking.count({ where: { depositPaid: true } }),
  ]);

  const totalRevenue = allBookings
    .filter((b) => b.status !== "cancelled")
    .reduce((sum, b) => sum + b.totalPrice, 0);

  const avgBookingValue = totalBookings > 0 ? Math.round(totalRevenue / totalBookings) : 0;

  // ── Monthly revenue data (last 6 months) ──────────────────────
  const now = new Date();
  const monthlyData = Array.from({ length: 6 }, (_, i) => {
    const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1);
    const monthLabel = d.toLocaleDateString("en-US", { month: "short", year: "2-digit" });
    const nextMonth = new Date(d.getFullYear(), d.getMonth() + 1, 1);

    const monthBookings = allBookings.filter((b) => {
      const bDate = new Date(b.createdAt);
      return bDate >= d && bDate < nextMonth && b.status !== "cancelled";
    });

    return {
      month: monthLabel,
      revenue: monthBookings.reduce((s, b) => s + b.totalPrice, 0),
      bookings: monthBookings.length,
    };
  });

  // ── Status distribution ───────────────────────────────────────
  const statusData = [
    { name: "Pending",   count: pendingBookings,   color: "#f59e0b" },
    { name: "Confirmed", count: confirmedBookings,  color: "#3b82f6" },
    { name: "Active",    count: activeBookings,     color: "#8b5cf6" },
    { name: "Completed", count: completedBookings,  color: "#10b981" },
    { name: "Cancelled", count: cancelledBookings,  color: "#ef4444" },
  ];

  const stats = [
    { label: "Total Cars",       value: totalCars,                                        sub: `${availableCars} available`,                          icon: "🚗", color: "bg-blue-50   text-blue-700"    },
    { label: "Total Bookings",   value: totalBookings,                                    sub: `${pendingBookings} pending review`,                   icon: "📋", color: "bg-purple-50 text-purple-700"  },
    { label: "Active / On-road", value: activeBookings,                                   sub: `${confirmedBookings} confirmed upcoming`,             icon: "🔑", color: "bg-green-50  text-green-700"   },
    { label: "Total Revenue",    value: `Rs. ${totalRevenue.toLocaleString()}`,            sub: `Avg Rs. ${avgBookingValue.toLocaleString()}/booking`, icon: "💰", color: "bg-yellow-50 text-yellow-700"  },
    { label: "Completed Trips",  value: completedBookings,                                 sub: `${cancelledBookings} cancelled`,                      icon: "✅", color: "bg-emerald-50 text-emerald-700"},
    { label: "Deposits Paid",    value: paidDeposits,                                     sub: `Out of ${totalBookings} bookings`,                    icon: "💳", color: "bg-violet-50 text-violet-700"  },
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <div>
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Dashboard</h2>
          <p className="text-gray-500 text-sm mt-1">Welcome back, Admin</p>
        </div>
        <Link href="/admin/cars/add">
          <button className="w-full sm:w-auto bg-blue-600 text-white px-5 py-2.5 rounded-xl font-bold hover:bg-blue-700 transition text-sm">
            + Add New Car
          </button>
        </Link>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5">
        {stats.map((stat) => (
          <div key={stat.label} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
            <div className={`w-10 h-10 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center text-xl sm:text-2xl mb-3 sm:mb-4 ${stat.color}`}>
              {stat.icon}
            </div>
            <p className="text-gray-400 text-[10px] sm:text-xs font-bold uppercase tracking-wide">{stat.label}</p>
            <p className="text-lg sm:text-2xl font-black text-gray-900 mt-1 truncate">{stat.value}</p>
            <p className="text-[10px] sm:text-xs text-gray-400 mt-1 truncate">{stat.sub}</p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <RevenueChart monthlyData={monthlyData} statusData={statusData} />

      {/* Recent Bookings */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-black text-gray-900">Recent Bookings</h3>
          <Link href="/admin/bookings" className="text-blue-600 text-sm font-bold hover:underline">
            View All
          </Link>
        </div>
        {recentBookings.length === 0 ? (
          <p className="text-gray-400 text-center py-8">No bookings yet.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="text-left text-xs text-gray-400 font-bold uppercase border-b">
                  <th className="pb-3">Customer</th>
                  <th className="pb-3">Car</th>
                  <th className="pb-3">Dates</th>
                  <th className="pb-3">Price</th>
                  <th className="pb-3">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recentBookings.map((b) => (
                  <tr key={b.id} className="py-3 hover:bg-gray-50/50 transition">
                    <td className="py-3 font-semibold text-gray-900">{b.customerName}</td>
                    <td className="py-3 text-gray-600">{b.car.name}</td>
                    <td className="py-3 text-gray-500 text-xs">
                      {new Date(b.startDate).toLocaleDateString("en-GB")} →{" "}
                      {new Date(b.endDate).toLocaleDateString("en-GB")}
                    </td>
                    <td className="py-3 font-bold text-blue-600">Rs. {b.totalPrice.toLocaleString()}</td>
                    <td className="py-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        b.status === "confirmed"  ? "bg-blue-100 text-blue-700"     :
                        b.status === "active"     ? "bg-purple-100 text-purple-700" :
                        b.status === "completed"  ? "bg-green-100 text-green-700"   :
                        b.status === "cancelled"  ? "bg-red-100 text-red-600"       :
                                                    "bg-yellow-100 text-yellow-700"
                      }`}>
                        {b.status}
                      </span>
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
