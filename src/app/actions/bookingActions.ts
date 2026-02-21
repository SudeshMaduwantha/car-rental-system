"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { sendBookingConfirmation, sendBookingCancellation } from "@/lib/email";
import { sendBookingSMS, sendCancellationSMS } from "@/lib/sms";
import { incrementCouponUse } from "./couponActions";

// =====================================
// AVAILABILITY CHECK
// =====================================
export async function checkAvailability(
  carId: string,
  startDate: Date,
  endDate: Date
): Promise<boolean> {
  // E date range eke overlap wena bookings thiyenawada kiyala check karanna
  const overlapping = await prisma.booking.findFirst({
    where: {
      carId,
      status: { not: "cancelled" },
      AND: [
        { startDate: { lte: endDate } },
        { endDate: { gte: startDate } },
      ],
    },
  });
  return overlapping === null; // null nam available
}

// =====================================
// CREATE BOOKING
// =====================================
export async function createBooking(formData: FormData) {
  const carId = formData.get("carId") as string;
  const customerName = formData.get("customerName") as string;
  const customerPhone = formData.get("customerPhone") as string;
  const customerEmail = (formData.get("customerEmail") as string) || null;
  const startDate = new Date(formData.get("startDate") as string);
  const endDate = new Date(formData.get("endDate") as string);
  const licenseImageUrl = (formData.get("licenseImageUrl") as string) || null;
  const couponCode      = (formData.get("couponCode") as string) || null;
  const discountAmount  = formData.get("discountAmount") ? parseInt(formData.get("discountAmount") as string) : 0;

  // Validation
  if (!customerName || !customerPhone || !startDate || !endDate) {
    throw new Error("All fields are required.");
  }
  if (startDate >= endDate) {
    throw new Error("Return date must be after pick-up date.");
  }

  // Car eka ganna (price calculate karanna)
  const car = await prisma.car.findUnique({ where: { id: carId } });
  if (!car) throw new Error("Car not found.");

  // Availability check
  const available = await checkAvailability(carId, startDate, endDate);
  if (!available) {
    throw new Error("Car is not available for selected dates.");
  }

  // Total price calculate: days * pricePerDay
  const days = Math.ceil(
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24)
  );
  const totalPrice = days * car.pricePerDay;
  const finalTotal = Math.max(0, totalPrice - discountAmount);
  const depositAmount = Math.ceil(finalTotal * 0.30); // 30% deposit required

  // Booking create karanna
  const booking = await prisma.booking.create({
    data: {
      carId,
      customerName,
      customerPhone,
      customerEmail,
      startDate,
      endDate,
      totalPrice: finalTotal,
      depositAmount,
      licenseImageUrl,
      couponCode,
      discountAmount,
      status: "confirmed",
    },
  });

  // Increment coupon use count
  if (couponCode) {
    incrementCouponUse(couponCode).catch(() => {});
  }

  revalidatePath(`/cars/${carId}`);

  // Send confirmation email (fire-and-forget)
  if (booking.customerEmail) {
    sendBookingConfirmation({
      to: booking.customerEmail,
      customerName: booking.customerName,
      carName: car.name,
      startDate: booking.startDate,
      endDate: booking.endDate,
      totalPrice: booking.totalPrice,
      bookingId: booking.id,
    }).catch(() => {});
  }

  // Send confirmation SMS (fire-and-forget)
  sendBookingSMS({
    to: booking.customerPhone,
    customerName: booking.customerName,
    carName: car.name,
    startDate: booking.startDate,
    endDate: booking.endDate,
    totalPrice: booking.totalPrice,
    bookingId: booking.id,
  }).catch(() => {});

  redirect(`/booking/success?bookingId=${booking.id}`);
}

// =====================================
// GET BOOKINGS FOR A CAR (Admin use)
// =====================================
export async function getCarBookings(carId: string) {
  return prisma.booking.findMany({
    where: { carId },
    orderBy: { startDate: "asc" },
  });
}

// =====================================
// GET ALL BOOKINGS (Admin dashboard)
// =====================================
export async function getAllBookings() {
  return prisma.booking.findMany({
    include: { car: true },
    orderBy: { createdAt: "desc" },
  });
}

// =====================================
// GET BOOKINGS BY PHONE (My Bookings page)
// =====================================
export async function getBookingsByPhone(phone: string) {
  return prisma.booking.findMany({
    where: { customerPhone: phone },
    include: { car: true },
    orderBy: { createdAt: "desc" },
  });
}

// =====================================
// CANCEL BOOKING (Customer self-cancel)
// =====================================
export async function cancelBooking(bookingId: string) {
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    include: { car: true },
  });
  if (!booking) throw new Error("Booking not found.");
  if (booking.status === "cancelled") throw new Error("Booking is already cancelled.");
  // Only allow cancel if trip hasn't started
  if (new Date(booking.startDate) <= new Date()) {
    throw new Error("Cannot cancel a booking that has already started.");
  }
  await prisma.booking.update({
    where: { id: bookingId },
    data: { status: "cancelled" },
  });

  // Send cancellation email
  if (booking.customerEmail) {
    sendBookingCancellation({
      to: booking.customerEmail,
      customerName: booking.customerName,
      carName: booking.car.name,
      startDate: booking.startDate,
      endDate: booking.endDate,
    }).catch(() => {});
  }

  // Send cancellation SMS (fire-and-forget)
  sendCancellationSMS({
    to: booking.customerPhone,
    customerName: booking.customerName,
    carName: booking.car.name,
    bookingId: booking.id,
  }).catch(() => {});

  revalidatePath("/bookings");
  revalidatePath(`/cars/${booking.carId}`);
  revalidatePath("/admin/bookings");
}

// =====================================
// UPDATE BOOKING STATUS (Admin)
// =====================================
const VALID_STATUSES = ["pending", "confirmed", "active", "completed", "cancelled"];

export async function updateBookingStatus(bookingId: string, status: string) {
  if (!VALID_STATUSES.includes(status)) throw new Error("Invalid status.");
  await prisma.booking.update({
    where: { id: bookingId },
    data: { status },
  });
  revalidatePath("/admin/bookings");
  revalidatePath("/bookings");
}

// =====================================
// MARK DEPOSIT PAID (Admin)
// =====================================
export async function markDepositPaid(bookingId: string, paid: boolean) {
  await prisma.booking.update({
    where: { id: bookingId },
    data: { depositPaid: paid },
  });
  revalidatePath("/admin/bookings");
}
