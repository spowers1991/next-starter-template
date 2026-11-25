
import Main from "@/components/html/{Main}/Main";
import { Metadata } from "next";
import { createMetadata } from "@/lib/seo/actions/create/createMetadata";
import BookingsCalendar from "@/components/services/{BookingCalendar}/BookingsCalendar";

export const metadata: Metadata = createMetadata({
  title: "Bookings",
  description: "Book a service to access exclusive features.",
});

export default function BookingsPage() {
  return (
    <Main>
      <BookingsCalendar />
    </Main>
  );
}
