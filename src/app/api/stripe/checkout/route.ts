import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";
import { prisma } from "@/lib/prisma";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY ?? "", {
  apiVersion: "2026-01-28.clover",
});

export async function POST(req: NextRequest) {
  try {
    const { bookingId } = await req.json();

    if (!bookingId) {
      return NextResponse.json({ error: "Missing bookingId" }, { status: 400 });
    }

    const booking = await prisma.booking.findUnique({
      where: { id: bookingId },
      include: { car: true },
    });

    if (!booking) {
      return NextResponse.json({ error: "Booking not found" }, { status: 404 });
    }

    if (!process.env.STRIPE_SECRET_KEY || process.env.STRIPE_SECRET_KEY.startsWith("sk_test_your")) {
      return NextResponse.json({ error: "Stripe not configured" }, { status: 503 });
    }

    const baseUrl = process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000";

    // Charge only the deposit amount (advance payment)
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      mode: "payment",
      line_items: [
        {
          price_data: {
            currency: "lkr",
            product_data: {
              name: `${booking.car.brand} ${booking.car.name} — Advance Payment`,
              description: `Booking #${booking.id.slice(-8).toUpperCase()} · ${new Date(booking.startDate).toLocaleDateString("en-GB")} → ${new Date(booking.endDate).toLocaleDateString("en-GB")}`,
            },
            unit_amount: booking.depositAmount * 100, // Stripe expects cents
          },
          quantity: 1,
        },
      ],
      customer_email: booking.customerEmail ?? undefined,
      metadata: { bookingId: booking.id },
      success_url: `${baseUrl}/booking/success?bookingId=${booking.id}&paid=true`,
      cancel_url: `${baseUrl}/booking/success?bookingId=${booking.id}`,
    });

    // Store session ID in booking
    await prisma.booking.update({
      where: { id: bookingId },
      data: { stripeSessionId: session.id },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe checkout error:", err);
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
  }
}
