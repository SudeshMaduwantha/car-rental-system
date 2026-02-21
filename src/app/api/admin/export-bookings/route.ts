import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  const bookings = await prisma.booking.findMany({
    include: { car: true },
    orderBy: { createdAt: "desc" },
  });

  const header = [
    "Booking ID",
    "Customer Name",
    "Customer Phone",
    "Customer Email",
    "Car",
    "Car Brand",
    "Pick-up Date",
    "Return Date",
    "Days",
    "Total Price (Rs.)",
    "Deposit Amount (Rs.)",
    "Deposit Paid",
    "Discount Amount (Rs.)",
    "Coupon Code",
    "Payment Status",
    "Status",
    "License URL",
    "Created At",
  ].join(",");

  const rows = bookings.map((b) => {
    const days = Math.ceil(
      (new Date(b.endDate).getTime() - new Date(b.startDate).getTime()) / (1000 * 60 * 60 * 24)
    );

    const escape = (v: string | null | undefined) => {
      if (!v) return "";
      return `"${v.replace(/"/g, '""')}"`;
    };

    return [
      escape(b.id.slice(-8).toUpperCase()),
      escape(b.customerName),
      escape(b.customerPhone),
      escape(b.customerEmail),
      escape(b.car.name),
      escape(b.car.brand),
      new Date(b.startDate).toLocaleDateString("en-GB"),
      new Date(b.endDate).toLocaleDateString("en-GB"),
      days,
      b.totalPrice,
      b.depositAmount,
      b.depositPaid ? "Yes" : "No",
      b.discountAmount,
      escape(b.couponCode),
      escape(b.paymentStatus),
      escape(b.status),
      escape(b.licenseImageUrl),
      new Date(b.createdAt).toLocaleString("en-GB"),
    ].join(",");
  });

  const csv = [header, ...rows].join("\n");
  const filename = `bookings-${new Date().toISOString().split("T")[0]}.csv`;

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
    },
  });
}
