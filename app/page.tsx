import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Footer } from "@/components/sections/footer";
import { Gallery } from "@/components/sections/gallery";
import { Hero } from "@/components/sections/hero";
import { LocationHours } from "@/components/sections/location-hours";
import { MenuHighlights } from "@/components/sections/menu-highlights";
import { ReservationForm } from "@/components/sections/reservation-form";
import { Testimonials } from "@/components/sections/testimonials";

export default function Home() {
  return <main><Hero /><About /><MenuHighlights /><Gallery /><Experience /><Testimonials /><LocationHours /><ReservationForm /><Footer /></main>;
}
