import Link from "next/link";
import { prisma } from "@/lib/prisma";
import InvoiceDownloadButton from "@/components/InvoiceDownloadButton";
import PayOnlineButton from "@/components/PayOnlineButton";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Booking Confirmed",
  description: "Your car rental booking has been confirmed. Download your invoice or pay online.",
  robots: { index: false, follow: false },
};

export default async function BookingSuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ bookingId?: string }>;
}) {
  const { bookingId } = await searchParams;

  let booking = null;
  if (bookingId) {
    try {
      booking = await prisma.booking.findUnique({
        where: { id: bookingId },
        include: { car: true },
      });
    } catch {
      // invalid id — just show generic success
    }
  }

  const days = booking
    ? Math.ceil(
        (new Date(booking.endDate).getTime() -
          new Date(booking.startDate).getTime()) /
          (1000 * 60 * 60 * 24)
      )
    : 0;

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6 py-20">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-10 max-w-lg w-full text-center">
        {/* Success icon */}
        <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
          </svg>
        </div>

        <h1 className="text-3xl font-black text-gray-900 mb-2">Booking Confirmed!</h1>
        <p className="text-gray-500 mb-8">Your car has been successfully booked.</p>

        {booking && (
          <div className="bg-gray-50 rounded-2xl p-6 text-left space-y-3 mb-8 border border-gray-100">
            <div className="flex justify-between">
              <span className="text-sm text-gray-500 font-semibold">Car</span>
              <span className="text-sm font-black text-gray-900">{booking.car.name}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500 font-semibold">Customer</span>
              <span className="text-sm font-black text-gray-900">{booking.customerName}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500 font-semibold">Pick-up</span>
              <span className="text-sm font-black text-gray-900">
                {new Date(booking.startDate).toLocaleDateString("en-LK")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500 font-semibold">Return</span>
              <span className="text-sm font-black text-gray-900">
                {new Date(booking.endDate).toLocaleDateString("en-LK")}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500 font-semibold">Duration</span>
              <span className="text-sm font-black text-gray-900">{days} day{days !== 1 ? "s" : ""}</span>
            </div>
            <div className="flex justify-between border-t pt-3">
              <span className="text-sm text-gray-500 font-semibold">Total Price</span>
              <span className="text-lg font-black text-blue-600">Rs. {booking.totalPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500 font-semibold">Advance Required (30%)</span>
              <span className="text-sm font-black text-orange-600">Rs. {booking.depositAmount.toLocaleString()}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-sm text-gray-500 font-semibold">Balance on Pickup</span>
              <span className="text-sm font-bold text-gray-700">Rs. {(booking.totalPrice - booking.depositAmount).toLocaleString()}</span>
            </div>
          </div>
        )}

        <div className="flex flex-col gap-3">
          {booking && (
            <InvoiceDownloadButton data={{
              bookingId: booking.id,
              customerName: booking.customerName,
              customerPhone: booking.customerPhone,
              customerEmail: booking.customerEmail,
              carName: booking.car.name,
              carBrand: booking.car.brand,
              startDate: booking.startDate.toISOString(),
              endDate: booking.endDate.toISOString(),
              days,
              totalPrice: booking.totalPrice,
              depositAmount: booking.depositAmount,
              couponCode: booking.couponCode,
              discountAmount: booking.discountAmount,
              status: booking.status,
              createdAt: booking.createdAt.toISOString(),
            }} />
          )}
          {booking && (
            <PayOnlineButton
              bookingId={booking.id}
              depositAmount={booking.depositAmount}
              paymentStatus={booking.paymentStatus}
              depositPaid={booking.depositPaid}
            />
          )}
          {booking?.customerPhone && (
            <Link href={`/bookings?phone=${encodeURIComponent(booking.customerPhone)}`}>
              <button className="w-full bg-gray-900 text-white py-3 rounded-2xl font-bold text-base hover:bg-gray-800 transition">
                View My Bookings
              </button>
            </Link>
          )}
          <Link href="/">
            <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition">
              Back to Home
            </button>
          </Link>
        </div>
      </div>
    </div>
  );
}
