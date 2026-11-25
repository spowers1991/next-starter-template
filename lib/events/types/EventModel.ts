export const EVENT_FIELDS = ["cinemaId", "screen", "movieId", "date", "time"] as const;

export type EventModel = Record<(typeof EVENT_FIELDS)[number], string>;