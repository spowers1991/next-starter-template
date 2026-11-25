"use client";

import type { Booking } from '@/lib/bookings/types/Booking';
import AddBookingForm from "@/components/services/{BookingCalendar}/[Bookings]/forms/AddBookingForm";
import { BookingsProvider } from "@/lib/bookings/state/BookingContext";

interface BookingFormProps{
  booking: Booking;
}

function BookingForm({ booking }: BookingFormProps) {
  return (
    <BookingsProvider>
      <AddBookingForm
        event={{
          name: booking.eventName,
          location: booking.location,
          date: booking.date,
          times: booking.time ? [booking.time] : [],
        }}
      />
    </BookingsProvider>
  );
}

export default BookingForm;