import { getAllBookings } from "@/app/actions/bookingActions";
import AdminBookingCalendar from "@/components/AdminBookingCalendar";

export default async function AdminCalendarPage() {
  const bookings = await getAllBookings();

  // Serialize for the client component
  const events = bookings.map((b) => ({
    id: b.id,
    carName: b.car.name,
    customerName: b.customerName,
    startDate: b.startDate.toISOString(),
    endDate: b.endDate.toISOString(),
    status: b.status,
    totalPrice: b.totalPrice,
  }));

  return (
    <div>
      <div className="mb-8">
        <h2 className="text-2xl sm:text-3xl font-black text-gray-900">Booking Calendar</h2>
        <p className="text-gray-500 text-sm mt-1">
          Visual overview of all bookings. Click any event for details.
        </p>
      </div>

      <AdminBookingCalendar bookings={events} />
    </div>
  );
}
