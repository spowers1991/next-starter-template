"use client";

import type { Event } from "@/lib/events/types/Event";
import MovieEvent from "@/components/services/{BookingCalendar}/[Events]/{Event}/{MovieEvent}/MovieEvent";

interface EventProps {
  event: Event;
  showDate?: boolean;
  data?: unknown[] | undefined;
}

function EventItem({ event }: EventProps) {

  return (
    <li>
      <MovieEvent event={event} />
    </li>
  );
}

export default EventItem;