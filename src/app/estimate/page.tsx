import type { Metadata } from "next";

import Hero from "@/components/estimate/Hero/Hero";
import EstimateForm from "@/components/estimate/EstimateForm/EstimateForm";
import Location from "@/components/estimate/Location/Location";

export const metadata: Metadata = {
  title: "Get an Estimate | Birdsall's Auto Works",
  description:
    "Request an estimate for auto body repair or paint correction from Birdsall's Auto Works in Athens, Pennsylvania.",
};

export default function EstimatePage() {
  return (
    <main>
      <Hero />
      <EstimateForm />
      <Location />
    </main>
  );
}