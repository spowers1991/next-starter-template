import type { Booking } from "@/lib/bookings/types/Booking";
import { toDateKey } from "@/lib/calendar/helpers/toDateKey";

export function getBookingsByDate(
  bookings: Booking[],
  selectedDate: Date | undefined
) {
  const dateKey = toDateKey(selectedDate);
  return dateKey
    ? bookings.filter(
        (booking) =>
          typeof booking?.date === "string" &&
          booking.date.slice(0, 10) === dateKey
      )
    : [];
}