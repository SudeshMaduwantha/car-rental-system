"use client";

import { useState } from "react";

interface BookedRange {
  startDate: string;
  endDate: string;
}

interface Props {
  bookedRanges: BookedRange[];
}

const DAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

function isBetween(date: Date, start: Date, end: Date) {
  const d = date.getTime();
  return d >= start.setHours(0, 0, 0, 0) && d <= end.setHours(23, 59, 59, 999);
}

function isBooked(date: Date, ranges: BookedRange[]) {
  return ranges.some((r) => isBetween(new Date(date), new Date(r.startDate), new Date(r.endDate)));
}

function CalendarMonth({
  year,
  month,
  bookedRanges,
}: {
  year: number;
  month: number;
  bookedRanges: BookedRange[];
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const firstDay = new Date(year, month, 1).getDay(); // 0=Sun
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array(firstDay).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  // Pad to complete last row
  while (cells.length % 7 !== 0) cells.push(null);

  return (
    <div className="flex-1 min-w-70">
      <h3 className="text-base font-black text-gray-800 text-center mb-4">
        {MONTHS[month]} {year}
      </h3>

      {/* Day headers */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-xs font-bold text-gray-400 py-1">
            {d}
          </div>
        ))}
      </div>

      {/* Day cells */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, i) => {
          if (!day) return <div key={i} />;

          const date = new Date(year, month, day);
          date.setHours(0, 0, 0, 0);
          const isPast = date < today;
          const booked = isBooked(date, bookedRanges);
          const isToday = date.getTime() === today.getTime();

          let cellClass =
            "text-center text-sm py-1.5 rounded-lg font-medium transition-all select-none ";

          if (isPast) {
            cellClass += "text-gray-300 cursor-default";
          } else if (booked) {
            cellClass +=
              "bg-red-100 text-red-600 font-bold cursor-not-allowed line-through";
          } else if (isToday) {
            cellClass += "bg-blue-600 text-white font-black ring-2 ring-blue-300";
          } else {
            cellClass += "text-gray-700 hover:bg-green-50 hover:text-green-700 cursor-default";
          }

          return (
            <div key={i} className={cellClass}>
              {day}
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function AvailabilityCalendar({ bookedRanges }: Props) {
  const now = new Date();
  const [offset, setOffset] = useState(0); // months offset from now

  const getMonthYear = (monthOffset: number) => {
    const d = new Date(now.getFullYear(), now.getMonth() + monthOffset, 1);
    return { year: d.getFullYear(), month: d.getMonth() };
  };

  const left = getMonthYear(offset);
  const right = getMonthYear(offset + 1);

  return (
    <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-black text-gray-900">Availability Calendar</h3>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setOffset((o) => o - 1)}
            disabled={offset === 0}
            className="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 disabled:opacity-30 disabled:cursor-not-allowed transition"
          >
            ‹
          </button>
          <button
            onClick={() => setOffset(0)}
            className="text-xs font-bold text-blue-600 hover:underline px-1"
          >
            Today
          </button>
          <button
            onClick={() => setOffset((o) => o + 1)}
            className="w-8 h-8 rounded-xl border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-gray-50 transition"
          >
            ›
          </button>
        </div>
      </div>

      {/* Two-month grid */}
      <div className="flex flex-col sm:flex-row gap-8">
        <CalendarMonth {...left} bookedRanges={bookedRanges} />
        <div className="hidden sm:block w-px bg-gray-100" />
        <CalendarMonth {...right} bookedRanges={bookedRanges} />
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 mt-6 pt-5 border-t border-gray-100 text-xs font-semibold text-gray-500">
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-blue-600 inline-block" /> Today
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-red-100 border border-red-200 inline-block" /> Booked
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-white border border-gray-200 inline-block" /> Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-4 h-4 rounded bg-gray-100 inline-block" /> Past
        </span>
      </div>
    </div>
  );
}
