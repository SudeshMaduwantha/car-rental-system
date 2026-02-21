// WhatsApp & SMS notification utilities
// Twilio credentials are optional — gracefully skipped if not set

let twilioClient: import("twilio").Twilio | null = null;

function getClient() {
  if (twilioClient) return twilioClient;
  const sid   = process.env.TWILIO_ACCOUNT_SID;
  const token = process.env.TWILIO_AUTH_TOKEN;
  if (!sid || !token || sid.startsWith("ACyour")) return null;
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const twilio = require("twilio");
  twilioClient = twilio(sid, token) as import("twilio").Twilio;
  return twilioClient;
}

// ── SMS Notifications ──────────────────────────────────────────────────────

export async function sendBookingSMS({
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
  const client = getClient();
  if (!client) return; // SMS not configured

  const from = process.env.TWILIO_FROM_NUMBER;
  if (!from) return;

  const start = startDate.toLocaleDateString("en-GB");
  const end   = endDate.toLocaleDateString("en-GB");
  const ref   = bookingId.slice(-8).toUpperCase();
  const url   = process.env.NEXT_PUBLIC_URL ?? "http://localhost:3000";

  const message =
    `Hi ${customerName}! 🚗 Your CarRent SL booking is confirmed.\n` +
    `Car: ${carName}\n` +
    `Dates: ${start} → ${end}\n` +
    `Total: Rs. ${totalPrice.toLocaleString()}\n` +
    `Ref: #${ref}\n` +
    `View: ${url}/bookings?phone=${encodeURIComponent(to)}`;

  try {
    await client.messages.create({ body: message, from, to });
  } catch (err) {
    console.error("SMS send failed:", err);
  }
}

export async function sendCancellationSMS({
  to,
  customerName,
  carName,
  bookingId,
}: {
  to: string;
  customerName: string;
  carName: string;
  bookingId: string;
}) {
  const client = getClient();
  if (!client) return;

  const from = process.env.TWILIO_FROM_NUMBER;
  if (!from) return;

  const ref = bookingId.slice(-8).toUpperCase();

  const message =
    `Hi ${customerName}, your CarRent SL booking #${ref} for ${carName} has been cancelled. ` +
    `Contact us if you need help.`;

  try {
    await client.messages.create({ body: message, from, to });
  } catch (err) {
    console.error("Cancellation SMS failed:", err);
  }
}

// ── WhatsApp helper — generates a pre-filled wa.me link ────────────────────

export function buildWhatsAppLink(phone: string, message: string) {
  const normalised = phone.replace(/\D/g, "");
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${normalised}?text=${encoded}`;
}
