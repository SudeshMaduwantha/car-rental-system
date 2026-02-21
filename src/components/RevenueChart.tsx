"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend,
} from "recharts";

interface MonthData {
  month: string;
  revenue: number;
  bookings: number;
}

interface StatusData {
  name: string;
  count: number;
  color: string;
}

interface RevenueChartProps {
  monthlyData: MonthData[];
  statusData: StatusData[];
}

const COLORS = {
  revenue: "#2563eb",
  bookings: "#7c3aed",
};

export default function RevenueChart({ monthlyData, statusData }: RevenueChartProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Revenue + Bookings area chart — spans 2 columns */}
      <div className="lg:col-span-2 bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 overflow-hidden min-w-0">
        <h3 className="text-base sm:text-lg font-black text-gray-900 mb-1">Revenue &amp; Bookings (Last 6 Months)</h3>
        <p className="text-xs text-gray-400 mb-5">Confirmed bookings only</p>
        <div className="w-full overflow-hidden">
        <ResponsiveContainer width="100%" height={220}>
          <AreaChart data={monthlyData} margin={{ top: 4, right: 4, bottom: 0, left: -10 }}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.revenue} stopOpacity={0.25} />
                <stop offset="95%" stopColor={COLORS.revenue} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorBookings" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={COLORS.bookings} stopOpacity={0.2} />
                <stop offset="95%" stopColor={COLORS.bookings} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
            <XAxis dataKey="month" tick={{ fontSize: 11, fill: "#94a3b8" }} />
            <YAxis yAxisId="left" tick={{ fontSize: 11, fill: "#94a3b8" }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}k`} />
            <YAxis yAxisId="right" orientation="right" tick={{ fontSize: 11, fill: "#94a3b8" }} />
            <Tooltip
              formatter={(value, name) =>
                name === "revenue" ? [`Rs. ${Number(value).toLocaleString()}`, "Revenue"] : [value, "Bookings"]
              }
              contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: 12 }}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />
            <Area
              yAxisId="left"
              type="monotone"
              dataKey="revenue"
              stroke={COLORS.revenue}
              strokeWidth={2.5}
              fill="url(#colorRevenue)"
              name="revenue"
            />
            <Area
              yAxisId="right"
              type="monotone"
              dataKey="bookings"
              stroke={COLORS.bookings}
              strokeWidth={2}
              fill="url(#colorBookings)"
              name="bookings"
            />
          </AreaChart>
        </ResponsiveContainer>
        </div>
      </div>

      {/* Booking status bar chart */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6 overflow-hidden min-w-0">
        <h3 className="text-base sm:text-lg font-black text-gray-900 mb-1">Booking Status</h3>
        <p className="text-xs text-gray-400 mb-5">All time breakdown</p>
        <div className="w-full overflow-hidden">
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={statusData} layout="vertical" margin={{ top: 0, right: 10, bottom: 0, left: 10 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" horizontal={false} />
            <XAxis type="number" tick={{ fontSize: 10, fill: "#94a3b8" }} />
            <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: "#64748b" }} width={72} />
            <Tooltip
              formatter={(value) => [value, "Bookings"]}
              contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: 12 }}
            />
            <Bar dataKey="count" radius={[0, 6, 6, 0]}>
              {statusData.map((entry) => (
                <rect key={entry.name} fill={entry.color} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
