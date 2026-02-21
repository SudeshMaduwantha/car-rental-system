import SearchBar from "../components/SearchBar";
import Link from 'next/link';
import { getAllCars } from "@/app/actions/carActions";
import { Suspense } from "react";
import Image from "next/image";
import CarImage from "@/components/CarImage";

interface HomeProps {
  searchParams: Promise<{ brand?: string; type?: string; category?: string; from?: string; to?: string }>;
}

// Car type → gradient + placeholder emoji
const TYPE_STYLE: Record<string, { grad: string; emoji: string }> = {
  Hybrid:   { grad: "from-emerald-600 to-teal-700",   emoji: "🌿" },
  Electric: { grad: "from-violet-600 to-indigo-700",  emoji: "⚡" },
  Petrol:   { grad: "from-orange-500 to-red-600",     emoji: "⛽" },
  Diesel:   { grad: "from-gray-600 to-gray-800",      emoji: "🔧" },
};

export default async function Home({ searchParams }: HomeProps) {
  const params = await searchParams;
  const filters = {
    brand: params.brand,
    type: params.type,
    category: params.category,
    from: params.from,
    to: params.to,
  };
  const hasFilters = Object.values(filters).some(Boolean);
  const cars = await getAllCars(filters);

  return (
    <main className="min-h-screen bg-gray-50">

      {/* ── HERO ── */}
      <section className="relative min-h-[480px] md:min-h-[560px] flex items-center justify-center overflow-hidden">
        {/* Background image */}
        <Image
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=1800&q=80"
          alt="Car hero"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-linear-to-b from-gray-950/70 via-gray-900/60 to-gray-950/80" />

        <div className="relative z-10 text-center text-white px-4 sm:px-6 py-16 sm:py-20 max-w-4xl mx-auto">
          <span className="inline-block bg-white/10 backdrop-blur border border-white/20 text-white text-xs font-bold px-4 py-1.5 rounded-full mb-5 sm:mb-6 uppercase tracking-widest">
            🇱🇰 #1 Car Rental in Sri Lanka
          </span>
          <h1 className="text-3xl sm:text-5xl md:text-7xl font-black mb-4 sm:mb-5 leading-tight">
            Drive Your<br />
            <span className="text-blue-400">Dream Car</span> Today
          </h1>
          <p className="text-base sm:text-xl text-gray-200 mb-8 sm:mb-10 max-w-xl mx-auto leading-relaxed">
            Premium vehicles, transparent pricing, island-wide service.
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-6 justify-center text-sm text-white/80">
            {["✅ No Hidden Fees", "🚗 50+ Vehicles", "🕐 Instant Booking", "📍 Island-Wide"].map((f) => (
              <span key={f} className="flex items-center gap-1 font-semibold text-xs sm:text-sm">{f}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ── SEARCH BAR ── */}
      <div className="px-4 sm:px-6 -mt-6 sm:-mt-8 relative z-20">
        <Suspense>
          <SearchBar />
        </Suspense>
      </div>

      {/* ── HOW IT WORKS ── */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="text-center mb-12">
          <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Simple Process</span>
          <h2 className="text-3xl font-black text-gray-900 mt-1">Rent a car in 3 easy steps</h2>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { step: "01", icon: "🔍", title: "Choose a Car", desc: "Browse our fleet and pick a car that suits your trip." },
            { step: "02", icon: "📅", title: "Book Your Dates", desc: "Select pick-up and return dates. Live price shown instantly." },
            { step: "03", icon: "🚗", title: "Drive Away", desc: "We confirm your booking and have the car ready for you." },
          ].map((s) => (
            <div key={s.step} className="relative bg-white rounded-2xl border border-gray-100 shadow-sm p-8 hover:shadow-lg transition-shadow">
              <span className="absolute top-5 right-5 text-3xl font-black text-blue-600/20 select-none">{s.step}</span>
              <span className="text-4xl">{s.icon}</span>
              <h3 className="text-lg font-black text-gray-900 mt-5 mb-2">{s.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── CAR GRID ── */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-20">
        <div className="flex justify-between items-end mb-10">
          <div>
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Our Fleet</span>
            <h2 className="text-3xl font-black text-gray-900 mt-1">
              {hasFilters ? "Search Results" : "Available Cars"}
            </h2>
            {hasFilters && (
              <p className="text-sm text-gray-500 mt-1">{cars.length} car{cars.length !== 1 ? "s" : ""} found</p>
            )}
          </div>
          <Link href="/admin" className="text-sm text-gray-400 hover:text-blue-600 transition font-semibold hidden md:block">Admin Panel →</Link>
        </div>

        {cars.length === 0 ? (
          <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-20 text-center">
            <p className="text-5xl mb-4">🔍</p>
            <p className="text-xl font-black text-gray-900">{hasFilters ? "No cars match your search" : "No cars available"}</p>
            <p className="text-sm text-gray-400 mt-2">{hasFilters ? "Try adjusting your filters." : "Add cars from the admin panel."}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cars.map((car) => {
              const style = TYPE_STYLE[car.type] ?? { grad: "from-blue-500 to-blue-700", emoji: "🚗" };
              return (
                <div key={car.id} className="bg-white rounded-3xl shadow-sm hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-gray-100 group">
                  {/* Image */}
                  <div className={`relative h-52 bg-linear-to-br ${style.grad} overflow-hidden`}>
                    {/* Emoji always rendered behind */}
                    <div className="absolute inset-0 flex flex-col items-center justify-center gap-2">
                      <span className="text-6xl opacity-80">{style.emoji}</span>
                      <span className="text-white/60 text-xs font-bold uppercase tracking-widest">{car.type}</span>
                    </div>
                    <CarImage
                      src={car.image}
                      name={car.name}
                      brand={car.brand}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    {/* Availability badge */}
                    <div className="absolute top-3 right-3">
                      <span className={`text-xs font-black px-2.5 py-1 rounded-full backdrop-blur-sm ${
                        car.isAvailable ? 'bg-green-500/90 text-white' : 'bg-red-500/90 text-white'
                      }`}>
                        {car.isAvailable ? '✓ Available' : '✗ Rented'}
                      </span>
                    </div>
                    {/* Price overlay */}
                    <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm rounded-xl px-3 py-1.5">
                      <p className="text-white font-black text-sm">Rs. {car.pricePerDay.toLocaleString()}<span className="text-white/60 font-normal text-xs">/day</span></p>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5">
                    <div className="mb-3">
                      <p className="text-xs text-gray-400 font-bold uppercase tracking-wide">{car.brand}</p>
                      <h3 className="text-lg font-black text-gray-900 group-hover:text-blue-600 transition-colors leading-tight">{car.name}</h3>
                    </div>

                    <div className="flex gap-2 flex-wrap mb-4">
                      <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-lg">⚙️ {car.transmission}</span>
                      <span className="bg-gray-100 text-gray-600 text-xs font-bold px-2.5 py-1 rounded-lg">👥 {car.seats} Seats</span>
                      <span className="bg-blue-50 text-blue-700 text-xs font-bold px-2.5 py-1 rounded-lg border border-blue-100">{car.type}</span>
                      {car.category && (
                        <span className="bg-purple-50 text-purple-700 text-xs font-bold px-2.5 py-1 rounded-lg border border-purple-100">{car.category}</span>
                      )}
                    </div>

                    {/* Feature tag pills (up to 4) */}
                    {car.features && car.features.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {car.features.slice(0, 4).map((f) => (
                          <span key={f} className="bg-green-50 text-green-700 text-xs font-semibold px-2 py-0.5 rounded-full border border-green-100">{f}</span>
                        ))}
                        {car.features.length > 4 && (
                          <span className="text-xs text-gray-400 font-semibold px-2 py-0.5">+{car.features.length - 4} more</span>
                        )}
                      </div>
                    )}

                    <Link href={`/cars/${car.id}`} className="block">
                      <button disabled={!car.isAvailable} className="w-full py-3 rounded-xl font-black text-sm transition-all shadow-sm active:scale-95 bg-gray-900 text-white hover:bg-blue-600 disabled:bg-gray-200 disabled:text-gray-400 disabled:cursor-not-allowed">
                        {car.isAvailable ? "Rent Now →" : "Not Available"}
                      </button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* ── WHY US ── */}
      <section className="bg-white border-t border-gray-100 py-12 sm:py-20 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-blue-600 text-xs font-bold uppercase tracking-widest">Why CarRent SL</span>
            <h2 className="text-3xl font-black text-gray-900 mt-1">Everything you need in a rental</h2>
          </div>
          <div className="grid md:grid-cols-4 gap-6">
            {[
              { icon: "🛡️", title: "Fully Insured", desc: "All cars covered for your peace of mind." },
              { icon: "💰", title: "Best Rates", desc: "Transparent pricing, no surprise fees." },
              { icon: "🔑", title: "Easy Booking", desc: "Book in minutes, drive within hours." },
              { icon: "📞", title: "24/7 Support", desc: "We're always here when you need us." },
            ].map((f) => (
              <div key={f.title} className="text-center p-6 rounded-2xl bg-gray-50 hover:bg-blue-50 transition-colors">
                <span className="text-4xl">{f.icon}</span>
                <h3 className="text-base font-black text-gray-900 mt-3 mb-1">{f.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

    </main>
  );
}