"use client";

import { useState } from "react";
import { createCar } from "@/app/actions/carActions";
import { useRouter } from "next/navigation";
import MultiImageUpload from "@/components/MultiImageUpload";

const FEATURE_OPTIONS = [
  { label: "A/C", icon: "❄️" },
  { label: "GPS", icon: "📍" },
  { label: "Bluetooth", icon: "🔵" },
  { label: "Baby Seat", icon: "👶" },
  { label: "Sunroof", icon: "☀️" },
  { label: "4WD", icon: "🔄" },
  { label: "Backup Camera", icon: "📷" },
  { label: "Heated Seats", icon: "🔥" },
  { label: "Apple CarPlay", icon: "📱" },
  { label: "USB Charging", icon: "🔌" },
];

export default function AddCarForm() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>([]);
  const router = useRouter();

  function toggleFeature(label: string) {
    setSelectedFeatures((prev) =>
      prev.includes(label) ? prev.filter((f) => f !== label) : [...prev, label]
    );
  }

  async function handleSubmit(formData: FormData) {
    setLoading(true);
    setError("");
    try {
      await createCar(formData);
      router.push("/admin/cars");
      router.refresh();
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong.");
      setLoading(false);
    }
  }

  return (
    <form action={handleSubmit} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-8 max-w-2xl">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

        {/* Car Name */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-gray-700 mb-1">Car Name *</label>
          <input name="name" required placeholder="Toyota Prius 2022" className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        {/* Brand */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Brand *</label>
          <input name="brand" required placeholder="Toyota" className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Price per Day (Rs.) *</label>
          <input name="pricePerDay" type="number" required placeholder="8500" className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Fuel Type *</label>
          <select name="type" required className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">Select type</option>
            {["Hybrid", "Petrol", "Diesel", "Electric"].map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Transmission */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Transmission *</label>
          <select name="transmission" required className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">Select</option>
            <option>Auto</option>
            <option>Manual</option>
          </select>
        </div>

        {/* Seats */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Seats *</label>
          <input name="seats" type="number" required placeholder="5" min={1} max={12} className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
          <select name="category" className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none">
            <option value="">Select category</option>
            {["Sedan", "SUV", "Hatchback", "Van", "Pickup", "Luxury", "Coupe"].map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Mileage */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Mileage Limit <span className="text-gray-400 font-normal">(km/day)</span></label>
          <input name="mileageLimitPerDay" type="number" placeholder="200" min={0}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Extra Charge <span className="text-gray-400 font-normal">(Rs./extra km)</span></label>
          <input name="extraChargePerKm" type="number" placeholder="50" min={0}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Weekend Surcharge <span className="text-gray-400 font-normal">(% extra for Sat/Sun)</span></label>
          <input name="weekendSurchargePercent" type="number" placeholder="0" min={0} max={100}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Car Photos <span className="text-gray-400 font-normal">(optional • multiple allowed)</span>
          </label>
          <MultiImageUpload />
        </div>

        {/* Feature Tags */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-gray-700 mb-2">Features <span className="text-gray-400 font-normal">(click to select)</span></label>
          <div className="flex flex-wrap gap-2">
            {FEATURE_OPTIONS.map(({ label, icon }) => {
              const active = selectedFeatures.includes(label);
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => toggleFeature(label)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                    active
                      ? "bg-green-600 text-white border-green-600 shadow-sm"
                      : "bg-white text-gray-600 border-gray-200 hover:border-green-400 hover:text-green-700"
                  }`}
                >
                  <span>{icon}</span>
                  {label}
                </button>
              );
            })}
          </div>
          <input type="hidden" name="features" value={JSON.stringify(selectedFeatures)} />
        </div>
      </div>

      {error && (
        <div className="mt-4 bg-red-50 border border-red-200 text-red-700 rounded-xl p-3 text-sm font-semibold">
          {error}
        </div>
      )}

      <div className="flex gap-3 mt-6">
        <button type="submit" disabled={loading} className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-black hover:bg-blue-700 transition disabled:opacity-50">
          {loading ? "Saving..." : "Add Car"}
        </button>
        <a href="/admin/cars" className="px-6 py-3 rounded-xl border border-gray-300 font-bold text-gray-700 hover:bg-gray-50 transition text-center">
          Cancel
        </a>
      </div>
    </form>
  );
}
