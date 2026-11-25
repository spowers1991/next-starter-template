"use client";

import { useMemo } from "react";
import { BookingsProvider } from "@/lib/bookings/state/BookingContext";
import Calendar from "./{Calendar}/Calendar";
import { MoviesProvider } from "@/services/[Movies]/state/MoviesContext";
import type { Movie } from "@/services/[Movies]/{Movie}/types/Movie";
import { EventsProvider } from "@/lib/events/state/EventsContext";
import { createSampleEvents } from "@/services/[Events]/data/sampleEvents";

interface BookingsCalendarProps {
  movies?: Movie[];
}

const EMPTY_MOVIES: Movie[] = [];

function BookingsCalendar({ movies }: BookingsCalendarProps) {
  const initialEvents = useMemo(() => createSampleEvents(movies ?? EMPTY_MOVIES), [movies]);
  const calendar = (
    <BookingsProvider>
      <Calendar />
    </BookingsProvider>
  );

  return (
    <EventsProvider initialEvents={initialEvents}>
      {movies ? (
        <MoviesProvider initialMovies={movies}>{calendar}</MoviesProvider>
      ) : calendar}
    </EventsProvider>
  );
}

export default BookingsCalendar;