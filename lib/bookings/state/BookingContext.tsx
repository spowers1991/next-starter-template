"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { Booking } from "@/lib/bookings/types/Booking";

const STORAGE_KEY = "bookings";

interface BookingContextValue {
  BOOKINGS_bookings: Booking[];
  BOOKINGS_setBookings: React.Dispatch<React.SetStateAction<Booking[]>>;
}

const BookingContext = createContext<BookingContextValue | undefined>(undefined);

export function BookingsProvider({
  initialBookings = [],
  children,
}: {
  initialBookings?: Booking[];
  children: React.ReactNode;
}) {
  const [BOOKINGS_bookings, BOOKINGS_setBookings] =
    useState<Booking[]>(initialBookings);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) BOOKINGS_setBookings(JSON.parse(stored));
    } catch {
      // Ignore unreadable stored data, matching the events context behavior.
    }
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify(BOOKINGS_bookings));
  }, [BOOKINGS_bookings, loaded]);

  return (
    <BookingContext.Provider value={{ BOOKINGS_bookings, BOOKINGS_setBookings }}>
      {children}
    </BookingContext.Provider>
  );
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBookings must be used within a BookingsProvider");
  }
  return context;
}
