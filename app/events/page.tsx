
import Main from "@/components/html/{Main}/Main";
import { Metadata } from "next";
import { createMetadata } from "@/lib/seo/actions/create/createMetadata";
import EventsList from "@/components/services/{BookingCalendar}/[Events]/Events";
import { getMovies } from "@/services/[Movies]/queries/getMovies";


export const metadata: Metadata = createMetadata({
  title: "Events",
  description: "View and manage upcoming events.",
});
 
const movies = await getMovies();

export default async function BookingsPage() {
  return (
    <Main>
      <EventsList data={movies} />
    </Main>
  );
}
