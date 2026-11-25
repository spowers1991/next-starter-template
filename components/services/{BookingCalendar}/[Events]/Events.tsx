"use client";

import { EventsProvider, useEvents } from "@/lib/events/state/EventsContext";
import type { Movie } from "@/services/[Movies]/{Movie}/types/Movie";
import { MoviesProvider } from "@/services/[Movies]/state/MoviesContext";
import Event from "@/components/services/{BookingCalendar}/[Events]/{Event}/Event";
import { BookingsProvider } from "@/lib/bookings/state/BookingContext";
import AddEventsForm from "./forms/AddEventsForm";

function EventsList() {
  const { EVENTS_events } = useEvents();

  const sorted = [...EVENTS_events].sort((a, b) =>
    `${a.date} ${a.times[0] ?? ""}`.localeCompare(`${b.date} ${b.times[0] ?? ""}`)
  );

  return (
    <ul className="grid grid-cols-3 gap-3">
      {sorted.map((event) => (
        <Event key={event.ref} event={event} showDate />
      ))}
    </ul>
  );
}

function Events({ data }: { data: Movie[] }) {
  return (
    <EventsProvider>
      <MoviesProvider initialMovies={data}>
        <BookingsProvider>
          <AddEventsForm />
          <EventsList />
        </BookingsProvider>
      </MoviesProvider>
    </EventsProvider>
  );
}

export default Events;
