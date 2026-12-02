import type { Metadata } from "next";
import Header from "@/components/layout/Header/Header";
import Footer from "@/components/layout/Footer/Footer";
import {
  Anton,
  Barlow,
  Barlow_Condensed,
  Source_Serif_4,
} from "next/font/google";

import "@/styles/globals.scss";

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
  style: ["normal", "italic"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const barlow = Barlow({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-barlow",
  display: "swap",
});

const sourceSerif = Source_Serif_4({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["italic"],
  variable: "--font-source-serif",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ||
      (process.env.VERCEL_PROJECT_PRODUCTION_URL
        ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
        : "http://localhost:3000")
  ),

  title: {
    default:
      "Birdsall's Auto Works | Auto Body Repair & Paint Correction",
    template: "%s | Birdsall's Auto Works",
  },

  description:
    "Locally owned auto body repair and paint correction in Athens, PA. Proudly serving the Valley and surrounding communities.",

  applicationName: "Birdsall's Auto Works",

  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Birdsall's Auto Works",

    title:
      "Birdsall's Auto Works | Local Roots. Quality Work.",

    description:
      "Professional auto body repair and paint correction in Athens, Pennsylvania.",

    images: [
      {
        url: "/images/logo/og-image.png",
        alt: "Birdsall's Auto Works — Local Roots. Quality Work.",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",

    title:
      "Birdsall's Auto Works | Local Roots. Quality Work.",

    description:
      "Professional auto body repair and paint correction in Athens, Pennsylvania.",

    images: ["/images/logo/og-image.png"],
  },

  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`
        ${anton.variable}
        ${barlowCondensed.variable}
        ${barlow.variable}
        ${sourceSerif.variable}
      `}
    >
      <body className="texture-cream">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
