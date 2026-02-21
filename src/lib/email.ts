// Email utility using Resend.
// Set RESEND_API_KEY in your .env file to enable email sending.
// Set FROM_EMAIL to a Resend-verified sender address (e.g. "bookings@yourdomain.com").
// If RESEND_API_KEY is not set, email sending is silently skipped.
import { Resend } from "resend";

const apiKey = process.env.RESEND_API_KEY;
const fromEmail = process.env.FROM_EMAIL ?? "CarRent SL <onboarding@resend.dev>";

function getResend(): Resend | null {
  if (!apiKey) return null;
  return new Resend(apiKey);
}

// ─── Booking Confirmation ─────────────────────────────────────────────────────
export async function sendBookingConfirmation({
  to,
  customerName,
  carName,
  startDate,
  endDate,
  totalPrice,
  bookingId,
}: {
  to: string;
  customerName: string;
  carName: string;
  startDate: Date;
  endDate: Date;
  totalPrice: number;
  bookingId: string;
}) {
  const resend = getResend();
  if (!resend || !to) return;

  const days = Math.ceil((endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24));
  const fmt = (d: Date) => d.toLocaleDateString("en-LK", { year: "numeric", month: "long", day: "numeric" });

  await resend.emails.send({
    from: fromEmail,
    to,
    subject: `✅ Booking Confirmed – ${carName} | CarRent SL`,
    html: `
      <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;padding:32px;background:#fff;border-radius:16px;border:1px solid #e5e7eb;">
        <div style="text-align:center;margin-bottom:28px;">
          <h1 style="font-size:28px;font-weight:900;color:#1d4ed8;margin:0;">CarRent SL</h1>
          <p style="color:#6b7280;font-size:14px;margin:4px 0 0;">Your booking is confirmed 🎉</p>
        </div>
        <p style="font-size:16px;color:#374151;">Hi <strong>${customerName}</strong>,</p>
        <p style="color:#374151;line-height:1.6;">Your rental booking for <strong>${carName}</strong> has been confirmed. Here are your booking details:</p>
        <div style="background:#f9fafb;border-radius:12px;padding:20px;margin:20px 0;border:1px solid #e5e7eb;">
          <table style="width:100%;font-size:14px;border-collapse:collapse;">
            <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Car</td><td style="padding:8px 0;font-weight:700;color:#111827;text-align:right;">${carName}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Pick-up Date</td><td style="padding:8px 0;font-weight:700;color:#111827;text-align:right;">${fmt(startDate)}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Return Date</td><td style="padding:8px 0;font-weight:700;color:#111827;text-align:right;">${fmt(endDate)}</td></tr>
            <tr><td style="padding:8px 0;color:#6b7280;font-weight:600;">Duration</td><td style="padding:8px 0;font-weight:700;color:#111827;text-align:right;">${days} day${days !== 1 ? "s" : ""}</td></tr>
            <tr style="border-top:1px solid #e5e7eb;">
              <td style="padding:12px 0 4px;color:#6b7280;font-weight:600;">Total Price</td>
              <td style="padding:12px 0 4px;font-weight:900;color:#2563eb;font-size:18px;text-align:right;">Rs. ${totalPrice.toLocaleString()}</td>
            </tr>
          </table>
        </div>
        <p style="font-size:13px;color:#9ca3af;">Booking Reference: <span style="font-family:monospace;color:#6b7280;">${bookingId.slice(-8).toUpperCase()}</span></p>
        <p style="color:#374151;font-size:14px;">Need to cancel? Visit <a href="${process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000"}/bookings" style="color:#2563eb;">My Bookings</a> and enter your phone number.</p>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0;"/>
        <p style="font-size:12px;color:#9ca3af;text-align:center;">CarRent SL · Island-Wide Car Rental Service · Sri Lanka</p>
      </div>
    `,
  });
}

// ─── Booking Cancellation ─────────────────────────────────────────────────────
export async function sendBookingCancellation({
  to,
  customerName,
  carName,
  startDate,
  endDate,
}: {
  to: string;
  customerName: string;
  carName: string;
  startDate: Date;
  endDate: Date;
}) {
  const resend = getResend();
  if (!resend || !to) return;

  const fmt = (d: Date) => d.toLocaleDateString("en-LK", { year: "numeric", month: "long", day: "numeric" });

  await resend.emails.send({
    from: fromEmail,
    to,
    subject: `❌ Booking Cancelled – ${carName} | CarRent SL`,
    html: `
      <div style="font-family:Inter,sans-serif;max-width:560px;margin:0 auto;padding:32px;background:#fff;border-radius:16px;border:1px solid #e5e7eb;">
        <div style="text-align:center;margin-bottom:28px;">
          <h1 style="font-size:28px;font-weight:900;color:#1d4ed8;margin:0;">CarRent SL</h1>
          <p style="color:#6b7280;font-size:14px;margin:4px 0 0;">Booking Cancellation</p>
        </div>
        <p style="font-size:16px;color:#374151;">Hi <strong>${customerName}</strong>,</p>
        <p style="color:#374151;line-height:1.6;">Your booking for <strong>${carName}</strong> (${fmt(startDate)} – ${fmt(endDate)}) has been cancelled.</p>
        <p style="color:#374151;font-size:14px;">If you didn't request this cancellation, please contact us immediately.</p>
        <a href="${process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000"}" style="display:inline-block;margin-top:16px;background:#2563eb;color:#fff;padding:12px 24px;border-radius:10px;font-weight:700;text-decoration:none;font-size:14px;">Book Again →</a>
        <hr style="border:none;border-top:1px solid #e5e7eb;margin:24px 0;"/>
        <p style="font-size:12px;color:#9ca3af;text-align:center;">CarRent SL · Island-Wide Car Rental Service · Sri Lanka</p>
      </div>
    `,
  });
}
