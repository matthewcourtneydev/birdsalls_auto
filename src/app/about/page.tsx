import type { Metadata } from "next";

import Hero from "@/components/about/Hero/Hero";
import OurStory from "@/components/about/OurStory/OurStory";
import OurShop from "@/components/about/OurShop/OurShop";
import OurValues from "@/components/about/OurValues/OurValues";
import Community from "@/components/about/Community/Community";
import Reviews from "@/components/shared/Review/Review";

export const metadata: Metadata = {
  title: "About Us | Birdsall's Auto Works | Athens, PA",
  description:
    "Meet the people behind Birdsall's Auto Works, an independently owned auto body repair and paint correction shop rooted in Athens, Pennsylvania.",
};

export default function AboutPage() {
  return (
    <>
      <Hero />

      <OurStory />

      <OurShop />

      <OurValues />

      <Community />

      <Reviews heading="Good Work Gets Around" />
    </>
  );
}