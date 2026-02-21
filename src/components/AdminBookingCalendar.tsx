"use client";

import { useState } from "react";

interface BookingEvent {
  id: string;
  carName: string;
  customerName: string;
  startDate: string;
  endDate: string;
  status: string;
  totalPrice: number;
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const STATUS_COLOR: Record<string, string> = {
  confirmed: "bg-green-500",
  active:    "bg-blue-500",
  pending:   "bg-yellow-500",
  completed: "bg-gray-400",
  cancelled: "bg-red-400",
};

function isoDate(d: Date) {
  return d.toISOString().slice(0, 10);
}

function getEventsForDay(events: BookingEvent[], dateStr: string) {
  return events.filter((e) => {
    const start = e.startDate.slice(0, 10);
    const end   = e.endDate.slice(0, 10);
    return dateStr >= start && dateStr <= end;
  });
}

export default function AdminBookingCalendar({ bookings }: { bookings: BookingEvent[] }) {
  const today = new Date();
  const [year, setYear]   = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth());
  const [tooltip, setTooltip] = useState<{ event: BookingEvent; x: number; y: number } | null>(null);

  function prevMonth() {
    if (month === 0) { setMonth(11); setYear((y) => y - 1); }
    else setMonth((m) => m - 1);
  }
  function nextMonth() {
    if (month === 11) { setMonth(0); setYear((y) => y + 1); }
    else setMonth((m) => m + 1);
  }
  function goToday() {
    setYear(today.getFullYear());
    setMonth(today.getMonth());
  }

  // Build calendar grid
  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];
  // Pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null);

  const todayStr = isoDate(today);

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden"
      onClick={() => setTooltip(null)}
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
        <button onClick={prevMonth} className="p-2 rounded-xl hover:bg-gray-100 transition text-gray-600 font-bold">‹</button>
        <div className="flex items-center gap-3">
          <h2 className="text-lg font-black text-gray-900">{MONTHS[month]} {year}</h2>
          <button
            onClick={goToday}
            className="text-xs font-bold text-blue-600 border border-blue-200 px-3 py-1 rounded-full hover:bg-blue-50 transition"
          >
            Today
          </button>
        </div>
        <button onClick={nextMonth} className="p-2 rounded-xl hover:bg-gray-100 transition text-gray-600 font-bold">›</button>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 px-6 py-3 border-b border-gray-50 bg-gray-50/50">
        {Object.entries(STATUS_COLOR).map(([status, color]) => (
          <span key={status} className="flex items-center gap-1.5 text-xs text-gray-600 font-semibold capitalize">
            <span className={`w-3 h-3 rounded-full ${color}`} />{status}
          </span>
        ))}
      </div>

      {/* Day headers */}
      <div className="grid grid-cols-7 border-b border-gray-100">
        {DAYS.map((d) => (
          <div key={d} className="py-2 text-center text-xs font-bold text-gray-400 uppercase tracking-wide">{d}</div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 auto-rows-fr">
        {cells.map((day, idx) => {
          if (!day) {
            return <div key={`empty-${idx}`} className="min-h-20 bg-gray-50/30 border-r border-b border-gray-50" />;
          }
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const isToday = dateStr === todayStr;
          const events = getEventsForDay(bookings, dateStr);
          const MAX_SHOW = 2;

          return (
            <div
              key={dateStr}
              className={`min-h-20 p-1.5 border-r border-b border-gray-100 transition-colors ${isToday ? "bg-blue-50" : "hover:bg-gray-50"}`}
            >
              <span className={`text-xs font-bold block mb-1 w-6 h-6 flex items-center justify-center rounded-full ${
                isToday ? "bg-blue-600 text-white" : "text-gray-500"
              }`}>
                {day}
              </span>

              <div className="space-y-0.5">
                {events.slice(0, MAX_SHOW).map((ev) => (
                  <div
                    key={ev.id + dateStr}
                    className={`text-white text-[10px] font-bold px-1.5 py-0.5 rounded truncate cursor-pointer hover:opacity-80 ${STATUS_COLOR[ev.status] ?? "bg-gray-400"}`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setTooltip({ event: ev, x: e.clientX, y: e.clientY });
                    }}
                  >
                    {ev.carName}
                  </div>
                ))}
                {events.length > MAX_SHOW && (
                  <span className="text-[10px] text-gray-400 font-bold">+{events.length - MAX_SHOW} more</span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 bg-white border border-gray-200 rounded-2xl shadow-xl p-4 w-56 text-sm pointer-events-none"
          style={{ top: tooltip.y + 12, left: tooltip.x + 12 }}
        >
          <p className="font-black text-gray-900 mb-1">{tooltip.event.carName}</p>
          <p className="text-gray-600 text-xs mb-0.5">👤 {tooltip.event.customerName}</p>
          <p className="text-gray-600 text-xs mb-0.5">
            📅 {new Date(tooltip.event.startDate).toLocaleDateString("en-LK")} →{" "}
            {new Date(tooltip.event.endDate).toLocaleDateString("en-LK")}
          </p>
          <p className="font-black text-blue-600 text-xs">Rs. {tooltip.event.totalPrice.toLocaleString()}</p>
          <span className={`inline-block mt-2 text-white text-[10px] font-bold px-2 py-0.5 rounded-full capitalize ${STATUS_COLOR[tooltip.event.status] ?? "bg-gray-400"}`}>
            {tooltip.event.status}
          </span>
        </div>
      )}
    </div>
  );
}
