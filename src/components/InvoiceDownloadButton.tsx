"use client";

import { useCallback } from "react";

interface InvoiceData {
  bookingId: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string | null;
  carName: string;
  carBrand: string;
  startDate: string;
  endDate: string;
  days: number;
  totalPrice: number;
  depositAmount: number;
  couponCode?: string | null;
  discountAmount?: number;
  status: string;
  createdAt: string;
}

export default function InvoiceDownloadButton({ data }: { data: InvoiceData }) {
  const handleDownload = useCallback(async () => {
    const { jsPDF } = await import("jspdf");
    const autoTable = (await import("jspdf-autotable")).default;

    const doc = new jsPDF({ unit: "mm", format: "a4" });

    const blue  = [37, 99, 235] as [number, number, number];
    const dark  = [17, 24, 39]  as [number, number, number];
    const gray  = [107, 114, 128] as [number, number, number];
    const light = [249, 250, 251] as [number, number, number];

    // ── Header bar ───────────────────────────────────────────────
    doc.setFillColor(...blue);
    doc.rect(0, 0, 210, 30, "F");

    doc.setTextColor(255, 255, 255);
    doc.setFontSize(20);
    doc.setFont("helvetica", "bold");
    doc.text("CarRent SL", 14, 13);
    doc.setFontSize(9);
    doc.setFont("helvetica", "normal");
    doc.text("Car Rental Booking Invoice", 14, 21);

    // Invoice ref + date (right side of header)
    doc.setFontSize(9);
    doc.text(`Invoice #${data.bookingId.slice(-8).toUpperCase()}`, 196, 13, { align: "right" });
    doc.text(`Date: ${new Date(data.createdAt).toLocaleDateString("en-GB")}`, 196, 21, { align: "right" });

    // ── Customer info ─────────────────────────────────────────────
    doc.setTextColor(...dark);
    doc.setFontSize(11);
    doc.setFont("helvetica", "bold");
    doc.text("Bill To", 14, 42);

    doc.setFontSize(10);
    doc.setFont("helvetica", "normal");
    doc.setTextColor(...gray);
    doc.text(data.customerName, 14, 50);
    doc.text(`Phone: ${data.customerPhone}`, 14, 56);
    if (data.customerEmail) doc.text(`Email: ${data.customerEmail}`, 14, 62);

    // Status badge
    const statusY = 42;
    doc.setFontSize(9);
    doc.setFont("helvetica", "bold");
    const statusColor = data.status === "confirmed" ? ([16, 185, 129] as [number, number, number])
      : data.status === "cancelled" ? ([239, 68, 68] as [number, number, number])
      : ([59, 130, 246] as [number, number, number]);
    doc.setFillColor(...statusColor);
    doc.roundedRect(150, statusY - 5, 46, 9, 2, 2, "F");
    doc.setTextColor(255, 255, 255);
    doc.text(data.status.toUpperCase(), 173, statusY + 1.5, { align: "center" });

    // ── Booking details table ─────────────────────────────────────
    const startFormatted = new Date(data.startDate).toLocaleDateString("en-GB");
    const endFormatted   = new Date(data.endDate).toLocaleDateString("en-GB");
    const balance        = data.totalPrice - data.depositAmount;

    autoTable(doc, {
      startY: 72,
      head: [["Description", "Details", "Amount (Rs.)"]],
      body: [
        [
          `${data.carBrand} ${data.carName}`,
          `${startFormatted} → ${endFormatted} (${data.days} day${data.days > 1 ? "s" : ""})`,
          data.totalPrice.toLocaleString(),
        ],
        ...(data.discountAmount && data.discountAmount > 0
          ? [[`Coupon Discount (${data.couponCode ?? ""})`, "Applied", `- ${data.discountAmount.toLocaleString()}`]]
          : []),
        ["", "", ""],
        ["Advance Payment (30%)", "Due at booking confirmation", data.depositAmount.toLocaleString()],
        ["Balance on Pickup", "Due when collecting car", balance.toLocaleString()],
      ],
      headStyles: { fillColor: blue, textColor: [255, 255, 255], fontStyle: "bold", fontSize: 10 },
      bodyStyles: { fontSize: 9, textColor: dark },
      alternateRowStyles: { fillColor: light },
      columnStyles: {
        0: { fontStyle: "bold", cellWidth: 75 },
        1: { cellWidth: 75 },
        2: { halign: "right", cellWidth: 35, fontStyle: "bold" },
      },
      foot: [[
        { content: "Total Payable", colSpan: 2, styles: { halign: "right", fontStyle: "bold", fillColor: light, textColor: dark, fontSize: 11 } },
        { content: `Rs. ${data.totalPrice.toLocaleString()}`, styles: { halign: "right", fontStyle: "bold", fillColor: blue as [number, number, number], textColor: [255, 255, 255] as [number, number, number], fontSize: 11 } },
      ]],
      footStyles: { fontSize: 11 },
      theme: "grid",
    });

    // ── Footer ────────────────────────────────────────────────────
    const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable?.finalY ?? 150;
    doc.setFontSize(8);
    doc.setFont("helvetica", "italic");
    doc.setTextColor(...gray);
    doc.text("Thank you for choosing CarRent SL. Please present this invoice when collecting your vehicle.", 14, finalY + 12);
    doc.text("For support, contact us at info@carrentsl.lk | +94 11 234 5678", 14, finalY + 18);

    // Page border line at bottom
    doc.setDrawColor(...blue);
    doc.setLineWidth(0.5);
    doc.line(14, 285, 196, 285);
    doc.setFontSize(7);
    doc.setTextColor(...gray);
    doc.setFont("helvetica", "normal");
    doc.text(`Booking Reference: ${data.bookingId}`, 14, 289);
    doc.text("Powered by CarRent SL", 196, 289, { align: "right" });

    doc.save(`invoice-${data.bookingId.slice(-8).toUpperCase()}.pdf`);
  }, [data]);

  return (
    <button
      onClick={handleDownload}
      className="w-full flex items-center justify-center gap-2 bg-emerald-600 text-white py-3 rounded-2xl font-bold text-base hover:bg-emerald-700 transition"
    >
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
      </svg>
      Download Invoice (PDF)
    </button>
  );
}
