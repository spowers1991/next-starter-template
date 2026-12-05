"use client";

import { useState } from "react";
import { DayPicker, type DateRange } from "react-day-picker";
import { useBookings } from "@/lib/bookings/state/BookingContext";
import { rangeToDates } from "@/lib/calendar/helpers/rangeToDates";
import Dates from "../{Calendar}/[Dates]/Dates";
import Button from "@/components/html/{Button}/Button";

import "react-day-picker/style.css";

function Calendar() {

  const { BOOKINGS_bookings } = useBookings();
  
  const handleSelect = (date: DateRange | undefined) => {
    setSelected(date);
  };

  const [selected, setSelected] = useState<DateRange | undefined>();

  const disabledDates = BOOKINGS_bookings.map(booking => new Date(booking.date));

  return (
    <>
      <DayPicker
        mode="range"
        selected={selected}
        onSelect={handleSelect}
        //disabled={disabledDates}
      />

    <div className="mt-4">
      <Button onClick={() => setSelected(undefined)}>
        Clear Selection
      </Button>
    </div>
      
      <Dates selectedDates={rangeToDates(selected)} />
    </>
  );
}

export default Calendar;