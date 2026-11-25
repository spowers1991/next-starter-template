import type { Cinema } from "@/services/[Cinemas]/{Cinema}/types/Cinema";

export const sampleCinemas: Cinema[] = [
  { id: "odeon-leicester-square", name: "Odeon Leicester Square", city: "London", screens: 1, showtimes: ["12:00", "15:30", "19:00"], url: "https://www.odeon.co.uk" },
  { id: "everyman-borough-yards", name: "Everyman Borough Yards", city: "London", screens: 5, showtimes: ["11:30", "14:45", "18:15"], url: "https://www.everymancinema.com" },
  { id: "light-cinema-cambridge", name: "Light Cinema", city: "Cambridge", screens: 9, showtimes: ["12:15", "16:00", "19:30"], url: "https://www.lightcinema.co.uk" },
  { id: "home-manchester", name: "HOME Cinema", city: "Manchester", screens: 5, showtimes: ["13:00", "16:30", "20:00"], url: "https://homemcr.org" },
  { id: "filmhouse-edinburgh", name: "Filmhouse", city: "Edinburgh", screens: 3, showtimes: ["12:30", "15:45", "19:15"], url: "https://www.filmhousecinema.com" },
];
