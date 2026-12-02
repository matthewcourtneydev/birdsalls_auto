import type { Metadata } from "next";

import Hero from "@/components/paint-correction/Hero/Hero";
import UnderstandingPaint from "@/components/paint-correction/UnderstandingPaint/UnderstandingPaint";
import CorrectionServices from "@/components/paint-correction/CorrectionServices/CorrectionServices";
import CorrectionProcess from "@/components/paint-correction/CorrectionProcess/CorrectionProcess";
import EstimateCTA from "@/components/shared/EstimateCTA/EstimateCTA";
import FAQ from "@/components/shared/FAQ/FAQ";
import { paintCorrectionFAQs } from '../../data/paintFAQs';

export const metadata: Metadata = {
  title: "Paint Correction in Athens, PA | Birdsall's Auto Works",
  description:
    "Professional paint correction in Athens, PA. Restore gloss, improve paint clarity and reduce surface imperfections with single-stage, two-stage and three-stage paint correction and orange peel removal from Birdsall's Auto Works.",
};

export default function PaintCorrectionPage() {
  return (
    <>
      <Hero />

      <UnderstandingPaint />

      <CorrectionServices />

      <EstimateCTA
        eyebrow="Give Your Finish a Second Chance"
        title="Bring Back the Brilliance."
        tagline="Every finish deserves the right approach."
        description="Let us evaluate your vehicle's paint and determine the right level of correction to restore its appearance."
        buttonLabel="Request an Estimate"
      />

      <CorrectionProcess />
      <FAQ
        eyebrow="Good to Know"
        title="Questions? We've Got Answers."
        subtitle="Everything you need to know before restoring your finish."
        items={paintCorrectionFAQs}
      />
    </>
  );
}