import type { Metadata } from "next";
import Hero from "@/components/auto-body/Hero/Hero";
import EstimateCTA from "@/components/shared/EstimateCTA/EstimateCTA";
import RepairProcess from "@/components/auto-body/RepairProcess/RepairProcess";
import BeforeAfter from "@/components/auto-body/BeforeAfter/BeforeAfter";
import FAQ from "@/components/shared/FAQ/FAQ";
import { autoBodyFAQs } from "@/data/autoBodyFAQs";

export const metadata: Metadata = {
  title: "Auto Body & Collision Repair in Athens, PA",
  description:
    "Auto body and collision repair at Birdsall's Auto Works in Athens, PA. Quality workmanship, professional refinishing and attention to detail.",
};

export default function AutoBodyRepairPage() {
  return (
    <main>
      <Hero />
      <EstimateCTA />
      <RepairProcess />
      <BeforeAfter />
      <FAQ items={autoBodyFAQs} />
    </main>
  );
}