"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";

const CAR_TYPES = ["All", "Hybrid", "Petrol", "Diesel", "Electric"];
const CAR_CATEGORIES = ["All", "Sedan", "SUV", "Hatchback", "Van", "Pickup", "Luxury", "Coupe"];

export default function SearchBar() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [brand, setBrand] = useState(searchParams.get("brand") ?? "");
  const [type, setType] = useState(searchParams.get("type") ?? "");
  const [category, setCategory] = useState(searchParams.get("category") ?? "");
  const [from, setFrom] = useState(searchParams.get("from") ?? "");
  const [to, setTo] = useState(searchParams.get("to") ?? "");

  const today = new Date().toISOString().split("T")[0];

  function handleSearch() {
    const params = new URLSearchParams();
    if (brand.trim()) params.set("brand", brand.trim());
    if (type && type !== "All") params.set("type", type);
    if (category && category !== "All") params.set("category", category);
    if (from) params.set("from", from);
    if (to) params.set("to", to);
    router.push(`/?${params.toString()}`);
  }

  function handleClear() {
    setBrand(""); setType(""); setCategory(""); setFrom(""); setTo("");
    router.push("/");
  }

  const hasFilters = brand || (type && type !== "All") || (category && category !== "All") || from || to;

  return (
    <div className="max-w-5xl mx-auto bg-white shadow-2xl rounded-2xl p-4 sm:p-6 relative z-10 border border-gray-100">
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-6 gap-3 sm:gap-4 items-end">

        {/* Brand / Name search */}
        <div className="md:col-span-1">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Brand / Name</label>
          <input
            type="text"
            value={brand}
            onChange={(e) => setBrand(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSearch()}
            placeholder="Toyota, Honda..."
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder-gray-400 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm"
          />
        </div>

        {/* Fuel Type */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Fuel Type</label>
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm"
          >
            {CAR_TYPES.map((t) => (
              <option key={t} value={t === "All" ? "" : t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Category */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Category</label>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm"
          >
            {CAR_CATEGORIES.map((c) => (
              <option key={c} value={c === "All" ? "" : c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Pick-up Date */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Pick-up</label>
          <input type="date" min={today} value={from} onChange={(e) => setFrom(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm" />
        </div>

        {/* Return Date */}
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wide mb-1.5">Return</label>
          <input type="date" min={from || today} value={to} onChange={(e) => setTo(e.target.value)}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none transition text-sm" />
        </div>

        {/* Buttons */}
        <div className="col-span-1 sm:col-span-2 md:col-span-1 flex gap-2">
          <button onClick={handleSearch}
            className="flex-1 bg-blue-600 text-white font-bold py-3 rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-100 active:scale-95 text-sm">
            Search
          </button>
          {hasFilters && (
            <button onClick={handleClear} title="Clear" className="px-3 py-3 rounded-xl border border-gray-200 text-gray-500 hover:bg-gray-50 transition text-sm font-bold">✕</button>
          )}
        </div>
      </div>

      {/* Active filter badges */}
      {hasFilters && (
        <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-100">
          <span className="text-xs text-gray-400 font-semibold self-center">Filters:</span>
          {brand && <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Brand: {brand}</span>}
          {type && type !== "All" && <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Fuel: {type}</span>}
          {category && category !== "All" && <span className="bg-purple-50 text-purple-700 text-xs font-bold px-3 py-1 rounded-full">Category: {category}</span>}
          {from && <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">From: {from}</span>}
          {to && <span className="bg-blue-50 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">To: {to}</span>}
        </div>
      )}
    </div>
  );
}