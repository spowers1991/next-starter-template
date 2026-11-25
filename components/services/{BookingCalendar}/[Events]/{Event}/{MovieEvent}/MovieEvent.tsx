"use client";

import type { Event } from "@/lib/events/types/Event";
import AddBookingForm from "../../../[Bookings]/forms/AddBookingForm";

import { useMovies } from "@/services/[Movies]/state/MoviesContext";
import { useBookings } from "@/lib/bookings/state/BookingContext";
import { sampleCinemas } from "@/services/[Cinemas]/data/cinemas";

interface MovieEventProps {
  event: Event;
}

function MovieEvent({ event }: MovieEventProps) {

  const { MOVIES_movies } = useMovies();
  const { BOOKINGS_bookings } = useBookings();

  console.log(BOOKINGS_bookings);

  const movie = MOVIES_movies.find(
    (item) => item._id === event.movieId || item.slug?.current === event.movieId
  );
  const cinema = sampleCinemas.find((item) => item.id === event.cinemaId);
  const eventName = movie?.title || movie?.name || "Unknown movie";

  return (
    <div className="p-4 border rounded">  
      <h2 className="text-xl font-bold mb-2">
        <b>
          {eventName}
        </b>
      </h2>
      <div className="text-lg mb-3">
        <p>
          {cinema?.name ?? "Unknown cinema"} — Screen {event.screen}
        </p>
          {event.times.map((time) => (
            <time key={time} dateTime={`${event.date}T${time}`}>
              <b>{time}</b>
            </time>
          ))}
        </div>
        <AddBookingForm
          event={{
            name: eventName,
            location: cinema?.name ?? "Unknown cinema",
            date: event.date,
            times: event.times
          }}
        />
    </div>
  );
}

export default MovieEvent;