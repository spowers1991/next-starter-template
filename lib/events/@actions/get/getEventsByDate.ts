import type { Event } from "@/lib/events/types/Event";
import { toDateKey } from "@/lib/calendar/helpers/toDateKey";

export const getEventsByDate = (
  events: Event[],
  date: Date | undefined
): Event[] => {
  const key = toDateKey(date);
  return key ? events.filter((event) => event.date === key) : [];
};
