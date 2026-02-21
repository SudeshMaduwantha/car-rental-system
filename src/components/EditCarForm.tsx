"use client";

import { useState } from "react";
import { updateCar } from "@/app/actions/carActions";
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

interface Car {
  id: string;
  name: string;
  brand: string;
  pricePerDay: number;
  type: string;
  transmission: string;
  seats: number;
  image: string | null;
  images: string[];
  category: string | null;
  mileageLimitPerDay: number | null;
  extraChargePerKm: number | null;
  features: string[];
  weekendSurchargePercent: number;
}

export default function EditCarForm({ car }: { car: Car }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [selectedFeatures, setSelectedFeatures] = useState<string[]>(car.features ?? []);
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
      await updateCar(car.id, formData);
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
          <input
            name="name"
            required
            defaultValue={car.name}
            placeholder="Toyota Prius 2022"
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Brand */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Brand *</label>
          <input
            name="brand"
            required
            defaultValue={car.brand}
            placeholder="Toyota"
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Price */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Price per Day (Rs.) *</label>
          <input
            name="pricePerDay"
            type="number"
            required
            defaultValue={car.pricePerDay}
            placeholder="8500"
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Type */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Fuel Type *</label>
          <select
            name="type"
            required
            defaultValue={car.type}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select type</option>
            {["Hybrid", "Petrol", "Diesel", "Electric"].map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        {/* Transmission */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Transmission *</label>
          <select
            name="transmission"
            required
            defaultValue={car.transmission}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select</option>
            <option>Auto</option>
            <option>Manual</option>
          </select>
        </div>

        {/* Seats */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Seats *</label>
          <input
            name="seats"
            type="number"
            required
            defaultValue={car.seats}
            min={1}
            max={12}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
          />
        </div>

        {/* Category */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Category</label>
          <select
            name="category"
            defaultValue={car.category ?? ""}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select category</option>
            {["Sedan", "SUV", "Hatchback", "Van", "Pickup", "Luxury", "Coupe"].map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>
        </div>

        {/* Mileage */}
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Mileage Limit <span className="text-gray-400 font-normal">(km/day)</span></label>
          <input name="mileageLimitPerDay" type="number" defaultValue={car.mileageLimitPerDay ?? ""} placeholder="200" min={0}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Extra Charge <span className="text-gray-400 font-normal">(Rs./extra km)</span></label>
          <input name="extraChargePerKm" type="number" defaultValue={car.extraChargePerKm ?? ""} placeholder="50" min={0}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>
        <div>
          <label className="block text-sm font-bold text-gray-700 mb-1">Weekend Surcharge <span className="text-gray-400 font-normal">(% extra for Sat/Sun)</span></label>
          <input name="weekendSurchargePercent" type="number" defaultValue={car.weekendSurchargePercent ?? 0} placeholder="0" min={0} max={100}
            className="w-full border border-gray-200 rounded-xl p-3 text-gray-900 placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 outline-none" />
        </div>

        {/* Images — Multiple upload */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-gray-700 mb-2">
            Car Photos
          </label>
          <MultiImageUpload
            initialImages={car.images.length > 0 ? car.images : (car.image ? [car.image] : [])}
          />
        </div>

        {/* Feature Tags */}
        <div className="md:col-span-2">
          <label className="block text-sm font-bold text-gray-700 mb-2">Features <span className="text-gray-400 font-normal">(click to toggle)</span></label>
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
        <button
          type="submit"
          disabled={loading}
          className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-black hover:bg-blue-700 transition disabled:opacity-50"
        >
          {loading ? "Saving..." : "Save Changes"}
        </button>
        <button
          type="button"
          onClick={() => router.push("/admin/cars")}
          className="px-6 py-3 rounded-xl font-bold border border-gray-200 text-gray-700 hover:bg-gray-50 transition"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
