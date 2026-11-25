import type { Booking } from "@/lib/bookings/types/Booking";
import type { Event } from "@/lib/events/types/Event";
import { getBookingsByDate } from "@/lib/bookings/@actions/get/getBookingsByDate";
import { getEventsByDate } from "@/lib/events/@actions/get/getEventsByDate";
import { toDateKey } from "@/lib/calendar/helpers/toDateKey";

export function getDateData(
  events: Event[],
  bookings: Booking[],
  selectedDate: Date | undefined
) {
  const dateKey = toDateKey(selectedDate);
  if (!dateKey) {
    return { events: [], bookings: [] };
  }

  return {
    events: getEventsByDate(events, selectedDate),
    bookings: getBookingsByDate(bookings, selectedDate),
  };
}