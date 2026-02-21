import { getCarById } from "@/app/actions/carActions";
import { getCarBookings } from "@/app/actions/bookingActions";
import { getCarReviews } from "@/app/actions/reviewActions";
import { notFound } from "next/navigation";
import BookingForm from "@/components/BookingForm";
import AvailabilityCalendar from "@/components/AvailabilityCalendar";
import CarGallery from "@/components/CarGallery";
import ReviewForm from "@/components/ReviewForm";
import StarRating from "@/components/StarRating";
import type { Metadata } from "next";

// ── SEO metadata ──────────────────────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  try {
    const { id } = await params;
    const car = await getCarById(id);
    if (!car) return {};
    const title = `${car.brand} ${car.name} — Rent from Rs. ${car.pricePerDay.toLocaleString()}/day | CarRent SL`;
    const description = `Book the ${car.brand} ${car.name} in Sri Lanka. ${car.seats} seats, ${car.transmission}, ${car.type}. Rs. ${car.pricePerDay.toLocaleString()}/day. Fast online booking, advance payment only 30%.`;
    const image = car.images[0] ?? car.image ?? undefined;
    return {
      title,
      description,
      openGraph: {
        title,
        description,
        images: image ? [image] : [],
        type: "website",
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: image ? [image] : [],
      },
    };
  } catch {
    return {};
  }
}

export default async function CarDetails({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;

  let car = null;
  try {
    car = await getCarById(id);
  } catch {
    notFound();
  }
  if (!car) notFound();

  // Upcoming confirmed bookings ganna (calendar ekata)
  const bookings = await getCarBookings(id);
  const upcomingBookings = bookings
    .filter((b) => b.status !== "cancelled" && new Date(b.endDate) >= new Date())
    .map((b) => ({
      startDate: b.startDate.toISOString(),
      endDate: b.endDate.toISOString(),
    }));

  const reviews = await getCarReviews(id);
  const avgRating = reviews.length
    ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 py-6 px-4 sm:px-6 md:py-12">
      <div className="max-w-6xl mx-auto space-y-6 md:space-y-10">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left: Image + Specs */}
          <div className="space-y-6">
            {/* Gallery: use images[] or fall back to single image / local file */}
            {(() => {
              const galleryImages =
                car!.images && car!.images.length > 0
                  ? car!.images
                  : car!.image
                  ? [car!.image]
                  : [];
              return <CarGallery images={galleryImages} name={car!.name} />;
            })()}

            {/* Specs card */}
            <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-6">
              <div className="flex justify-between items-start mb-3">
                <div>
                  <h1 className="text-2xl font-black text-gray-900">{car!.name}</h1>
                  <p className="text-gray-500 font-medium">{car!.brand} · {car!.type}</p>
                  {reviews.length > 0 && (
                    <div className="flex items-center gap-1.5 mt-1">
                      <StarRating rating={avgRating} size="sm" />
                      <span className="text-xs text-gray-500 font-semibold">{avgRating.toFixed(1)} ({reviews.length} review{reviews.length !== 1 ? "s" : ""})</span>
                    </div>
                  )}
                </div>
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                  car!.isAvailable ? "bg-green-100 text-green-700" : "bg-red-100 text-red-600"
                }`}>
                  {car!.isAvailable ? "Available" : "Currently Rented"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-4">
                {[
                  { label: "Transmission", value: car!.transmission },
                  { label: "Fuel Type", value: car!.type },
                  { label: "Seats", value: `${car!.seats} Persons` },
                  { label: "Brand", value: car!.brand },
                  ...(car!.category ? [{ label: "Category", value: car!.category }] : []),
                ].map((spec) => (
                  <div key={spec.label} className="p-3 bg-gray-50 rounded-2xl border border-gray-100">
                    <p className="text-xs text-gray-400 font-bold uppercase">{spec.label}</p>
                    <p className="text-gray-900 font-bold">{spec.value}</p>
                  </div>
                ))}
              </div>

              <div className="mt-4 pt-4 border-t">
                <p className="text-gray-400 text-xs font-bold uppercase">Price per Day</p>
                <p className="text-3xl font-black text-blue-600">Rs. {car!.pricePerDay.toLocaleString()}</p>
              </div>

              {/* Feature Tags */}
              {car!.features && car!.features.length > 0 && (
                <div className="mt-4 pt-4 border-t">
                  <p className="text-gray-400 text-xs font-bold uppercase mb-2">Included Features</p>
                  <div className="flex flex-wrap gap-2">
                    {car!.features.map((f) => (
                      <span key={f} className="bg-green-50 text-green-700 text-xs font-bold px-3 py-1 rounded-full border border-green-100">
                        {f}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right: Booking Form */}
          <div className="bg-white rounded-3xl border border-gray-100 shadow-sm p-4 sm:p-6 md:p-8">
            {car!.isAvailable ? (
              <BookingForm
                carId={car!.id}
                carName={car!.name}
                pricePerDay={car!.pricePerDay}
                mileageLimitPerDay={car!.mileageLimitPerDay}
                extraChargePerKm={car!.extraChargePerKm}
                weekendSurchargePercent={car!.weekendSurchargePercent}
              />
            ) : (
              <div className="h-full flex flex-col items-center justify-center text-center py-10">
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-4">
                  <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </div>
                <h3 className="text-xl font-black text-gray-800 mb-2">Not Available</h3>
                <p className="text-gray-500 text-sm">This car is currently rented out. Please check back later.</p>
              </div>
            )}
          </div>
        </div>

        {/* Availability Calendar */}
        <AvailabilityCalendar bookedRanges={upcomingBookings} />

        {/* Reviews Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Review Form */}
          <ReviewForm carId={car!.id} />

          {/* Reviews List */}
          <div className="space-y-4">
            <h3 className="text-xl font-black text-gray-900">
              Reviews {reviews.length > 0 && <span className="text-gray-400 font-semibold text-base">({reviews.length})</span>}
            </h3>

            {reviews.length === 0 ? (
              <div className="bg-white rounded-2xl border border-dashed border-gray-200 p-10 text-center">
                <p className="text-3xl mb-2">💬</p>
                <p className="text-gray-500 font-semibold">No reviews yet — be the first!</p>
              </div>
            ) : (
              reviews.map((r) => (
                <div key={r.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-5">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <p className="font-black text-gray-900 text-sm">{r.authorName}</p>
                      <p className="text-xs text-gray-400">{new Date(r.createdAt).toLocaleDateString("en-LK")}</p>
                    </div>
                    <StarRating rating={r.rating} size="sm" />
                  </div>
                  <p className="text-sm text-gray-600 leading-relaxed">{r.comment}</p>
                </div>
              ))
            )}
          </div>
        </div>

      </div>
    </div>
  );
}