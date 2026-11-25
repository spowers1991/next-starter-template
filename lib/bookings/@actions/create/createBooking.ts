import type { Booking } from "@/lib/bookings/types/Booking";

export const createBooking = (form: HTMLFormElement): Booking => {
  const data = new FormData(form);
  return { 
    name: String(data.get("name") ?? "").trim(),
    eventName: String(data.get("eventName") ?? "").trim(),
    location: String(data.get("location") ?? "").trim(),
    date: String(data.get("date") ?? ""),
    time: String(data.get("time") ?? "")
  };
};
