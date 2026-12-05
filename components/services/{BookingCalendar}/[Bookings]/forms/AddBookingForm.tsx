"use client";

import Form from "@/components/html/{Form}/Form";
import FormField from "@/components/html/{Form}/{FormField}/FormField";
import Button from "@/components/html/{Button}/Button";
import { createBooking } from "@/lib/bookings/@actions/create/createBooking";
import { useBookings } from "@/lib/bookings/state/BookingContext";
import { toDateKey } from "@/lib/calendar/helpers/toDateKey";
import { useAuth } from "@/lib/supabase/auth/state/AuthContext";

interface AddBookingFormProps {
  event: {
    name?: string;
    location?: string;
    date: Date | string | undefined;
    times: string[];
  };
}

function AddBookingForm({ event }: AddBookingFormProps) {
  const { BOOKINGS_setBookings } = useBookings();
  const { user } = useAuth();
  console.log(user)
  const dateValue = event.date instanceof Date ? toDateKey(event.date) : event.date ?? "";

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const booking = createBooking(form);
    if (!booking.name) return;
    BOOKINGS_setBookings((previous) => [...previous, booking]);
    form.reset();
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormField key={`${user?.id ?? "guest"}:${user?.id ?? "guest"}`} label="Name" name="name" value={user?.email ?? ""}  required />
      <FormField
        label="Event Name"
        name="eventName"
        required
        defaultValue={event.name}
      />
      <FormField
        label="Location"
        name="location"
        required
        defaultValue={event.location}
      />
      <FormField label="Date" name="date" type="date" required value={dateValue} />
      <FormField
        label="Time"
        name="time"
        type="select"
        options={event.times}
        required
        defaultValue={event.times[0]}
      />
      <Button options={{ type: "submit" }}>Add Booking</Button>
    </Form>
  );
}

export default AddBookingForm;
