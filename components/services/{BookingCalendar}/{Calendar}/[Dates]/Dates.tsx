"use client";

import Date from "./{Date}/Date";

interface DatesProps {
  selectedDates: Date[];
}

function Dates({ selectedDates }: DatesProps) {
  return (
    <>
      <div className="grid grid-rows-3 gap-4">
        {selectedDates.map((selected, index) => (
          <Date key={index} selectedDate={selected} />
        ))}
      </div>
    </>
  );
}

export default Dates;