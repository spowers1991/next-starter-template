"use client";

import Event from "@/components/services/{BookingCalendar}/[Events]/{Event}/Event";
import { useEvents } from "@/lib/events/state/EventsContext";
import { getDateData } from "@/lib/calendar/@actions/get/getDateData";

interface DateProps {
  selectedDate: Date | undefined;
}

function Date({ selectedDate }: DateProps) {
  const { EVENTS_events } = useEvents();
  const { events: dateEvents } = getDateData(
    EVENTS_events,
    [],
    selectedDate
  );

  if (dateEvents.length === 0) {
    return null;
  }
  
  return (
    <div className="p-4 border rounded">
      <b>
        {selectedDate ? selectedDate.toDateString() : "Not Selected"}
      </b>

      <ul className="grid grid-cols-1 gap-3">
        {dateEvents.map((event, i) => (
          <Event key={i} event={event} />
        ))}
      </ul>
    </div>
  );
}

export default Date;