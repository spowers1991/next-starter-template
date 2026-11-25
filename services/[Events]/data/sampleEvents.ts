import type { Event } from "@/lib/events/types/Event";
import type { Movie } from "@/services/[Movies]/{Movie}/types/Movie";
import { toDateKey } from "@/lib/calendar/helpers/toDateKey";
import { sampleCinemas } from "@/services/[Cinemas]/data/cinemas";

export function createSampleEvents(movies: Movie[]): Event[] {
  const moviesWithIds = movies
    .map((movie) => ({
      movieId: movie._id ?? movie.slug?.current,
    }))
    .filter((movie): movie is { movieId: string } => Boolean(movie.movieId));

  return moviesWithIds.slice(0, 3).flatMap(({ movieId }, index) => {
    const cinema = sampleCinemas[index % sampleCinemas.length];
    const time = cinema.showtimes[index % cinema.showtimes.length];
    const date = new Date();
    date.setDate(date.getDate() + index + 1);
    const dateKey = toDateKey(date);

    if (!time) return [];

    return [{
      type: "screening",
      ref: `sample-screening-${index + 1}`,
      cinemaId: cinema.id,
      screen: (index % cinema.screens) + 1,
      movieId,
      date: dateKey,
      times: [time],
    }];
  });
}
