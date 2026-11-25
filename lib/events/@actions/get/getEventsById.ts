import type { Event } from "@/lib/events/types/Event";

export function getEventsById(events: Event[], ref: string) {
  return events.find((event) => event.ref === ref);
}