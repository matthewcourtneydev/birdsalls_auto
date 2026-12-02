import Hero from "@/components/sections/home/Hero/Hero";
import Services from "@/components/sections/home/Services/Services";
import ServiceArea from "@/components/sections/home/ServiceArea/ServiceArea";
import AboutPreview from "@/components/sections/home/AboutPreview/AboutPreview";
import Reviews from "@/components/shared/Review/Review";

export default function Home() {
  return (
    <main>
      <Hero />
      <Services />
      <ServiceArea />
      <AboutPreview />
      <Reviews />
    </main>
  );
}