"use client";

import { useState } from "react";
import Form from "@/components/html/{Form}/Form";
import Select from "@/components/html/{Select}/Select";
import Option from "@/components/html/{Option}/Option";
import Button from "@/components/html/{Button}/Button";
import Label from "@/components/html/{Label}/Label";
import { createEvent } from "@/lib/events/@actions/create/createEvent";
import { useEvents } from "@/lib/events/state/EventsContext";
import { sampleCinemas } from "@/services/[Cinemas]/data/cinemas";
import { useMovies } from "@/services/[Movies]/state/MoviesContext";


function AddEventsForm() {
  const { EVENTS_setEvents } = useEvents();
  const { MOVIES_movies } = useMovies();
  const [cinemaId, setCinemaId] = useState(sampleCinemas[0]?.id ?? "");
  const selectedCinema = sampleCinemas.find((cinema) => cinema.id === cinemaId);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const event = createEvent(form);
    EVENTS_setEvents((prev) => [...prev, event]);
    form.reset();
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Label className="text-sm font-medium">Cinema</Label>
      <Select
        name="cinemaId"
        required
        value={cinemaId}
        onChange={(event) => setCinemaId(event.target.value)}
        className="border rounded p-2 mb-4 block"
      >
        {sampleCinemas.map((cinema) => (
          <Option key={cinema.id} value={cinema.id}>
            {cinema.name} ({cinema.city})
          </Option>
        ))}
      </Select>

      <Label className="text-sm font-medium">Screen</Label>
      <Select name="screen" required className="border rounded p-2 mb-4 block">
        {Array.from({ length: selectedCinema?.screens ?? 0 }, (_, index) => (
          <Option key={index + 1} value={index + 1}>
            Screen {index + 1}
          </Option>
        ))}
      </Select>

      <Label className="text-sm font-medium">Movie</Label>
      <Select name="movieId" required className="border rounded p-2 mb-4 block">
        {MOVIES_movies.map((movie) => (
          <Option key={movie._id} value={movie._id}>
            {movie.title || movie.name}
          </Option>
        ))}
      </Select>

      <input type="date" name="date"/>

      <Label className="text-sm font-medium">Time</Label>
      <Select
        name="time"
        required
        disabled={!selectedCinema?.showtimes.length}
        className="border rounded p-2 mb-4 block"
      >
        {selectedCinema?.showtimes.map((time) => (
          <Option key={time} value={time}>
            {time}
          </Option>
        ))}
      </Select>

      <Button options={{ type: "submit" }}>Add Event</Button>
    </Form>
  );
}

export default AddEventsForm;