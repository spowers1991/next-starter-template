"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Event } from "@/lib/events/types/Event";
import { getEventsById } from "@/lib/events/@actions/get/getEventsById";
import { getEventsByDate as ACTIONS_getEventsByDate } from "@/lib/events/@actions/get/getEventsByDate";

const STORAGE_KEY = "booking-events";
const EMPTY_EVENTS: Event[] = [];

function normalizeEvent(value: unknown): Event | undefined {
  if (
    typeof value !== "object" ||
    value === null ||
    !("cinemaId" in value) ||
    typeof value.cinemaId !== "string" ||
    !("movieId" in value) ||
    typeof value.movieId !== "string" ||
    !("date" in value) ||
    typeof value.date !== "string"
  ) {
    return undefined;
  }

  const times =
    "times" in value &&
    Array.isArray(value.times) &&
    value.times.every((time) => typeof time === "string")
      ? value.times
      : "time" in value && typeof value.time === "string"
        ? [value.time]
        : undefined;

  if (!times) return undefined;

  return {
    type: "type" in value && typeof value.type === "string" ? value.type : "screening",
    ref: "ref" in value && typeof value.ref === "string" && value.ref
      ? value.ref
      : crypto.randomUUID(),
    cinemaId: value.cinemaId,
    screen: "screen" in value && typeof value.screen === "number" ? value.screen : 1,
    movieId: value.movieId,
    date: value.date,
    times,
  };
}

interface EventsContextValue {
  EVENTS_events: Event[];
  EVENTS_setEvents: React.Dispatch<React.SetStateAction<Event[]>>;
  EVENTS_getEventById: (ref: string) => Event | undefined;
  Events_getEventsByDate: (date: Date) => Event[];
}

const EventsContext = createContext<EventsContextValue | undefined>(undefined);

export function EventsProvider({
  initialEvents = EMPTY_EVENTS,
  children,
}: {
  initialEvents?: Event[];
  children: React.ReactNode;
}) {
  const [EVENTS_events, EVENTS_setEvents] = useState<Event[]>(initialEvents);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored !== null) {
        const savedEvents: unknown = JSON.parse(stored);
        if (!Array.isArray(savedEvents)) {
          throw new Error("Saved events have an invalid format.");
        }

        if (savedEvents.length === 0 && initialEvents.length > 0) {
          EVENTS_setEvents(initialEvents);
          return;
        }

        const events: Event[] = savedEvents.map((savedEvent) => {
          const event = normalizeEvent(savedEvent);
          if (!event) {
            throw new Error("Saved events have an invalid format.");
          }
          return event;
        });

        EVENTS_setEvents(events);
      }
    } catch (error) {
      console.error("Unable to load saved events.", error);
    } finally {
      setLoaded(true);
    }
  }, [initialEvents]);

  useEffect(() => {
    if (!loaded) return;

    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(EVENTS_events));
    } catch (error) {
      console.error("Unable to save events.", error);
    }
  }, [EVENTS_events, loaded]);

  const EVENTS_getEventById = (ref: string) =>
    getEventsById(EVENTS_events, ref);

  const Events_getEventsByDate = (date: Date) =>
    ACTIONS_getEventsByDate(EVENTS_events, date);

  return (
    <EventsContext.Provider value={{ EVENTS_events, EVENTS_setEvents, EVENTS_getEventById, Events_getEventsByDate }}>
      {children}
    </EventsContext.Provider>
  );
}

export function useEvents() {
  const context = useContext(EventsContext);
  if (!context) {
    throw new Error("useEvents must be used within a EventsProvider");
  }
  return context;
}
