import { createFileRoute } from "@tanstack/react-router";
import { SmoothScroll } from "@/components/landing/SmoothScroll";
import { Cursor } from "@/components/landing/Cursor";
import { Loader } from "@/components/landing/Loader";
import { ScrollProgress } from "@/components/landing/ScrollProgress";
import { Nav } from "@/components/landing/Nav";
import { Hero } from "@/components/landing/Hero";
import { Featured } from "@/components/landing/Featured";
import { CityMap } from "@/components/landing/CityMap";
import { WhyUs } from "@/components/landing/WhyUs";
import { Categories } from "@/components/landing/Categories";
import { Calculator } from "@/components/landing/Calculator";
import { Testimonials } from "@/components/landing/Testimonials";
import { CinematicSection } from "@/components/landing/CinematicSection";
import { Contact } from "@/components/landing/Contact";
import { Footer } from "@/components/landing/Footer";

export const Route = createFileRoute("/")({
  component: Index,
});

function Index() {
  return (
    <main className="relative bg-background text-foreground">
      <Loader />
      <SmoothScroll />
      <Cursor />
      <ScrollProgress />
      <Nav />
      <Hero />
      <Featured />
      <CityMap />
      <WhyUs />
      <Categories />
      <Calculator />
      <Testimonials />
      <CinematicSection />
      <Contact />
      <Footer />
    </main>
  );
}
