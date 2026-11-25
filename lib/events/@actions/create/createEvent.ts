import { EVENT_FIELDS, type EventModel } from "@/lib/events/types/EventModel";
import type { Event } from "@/lib/events/types/Event";

export const createEvent = (form: HTMLFormElement): Event => {
  const data = new FormData(form);
  const model = Object.fromEntries(
    EVENT_FIELDS.map((field) => [field, String(data.get(field) ?? "")])
  ) as EventModel;

  return {
    type: "screening",
    ref: crypto.randomUUID(),
    cinemaId: model.cinemaId,
    screen: Number(model.screen),
    movieId: model.movieId,
    date: model.date,
    times: model.time ? [model.time] : [],
  };
};