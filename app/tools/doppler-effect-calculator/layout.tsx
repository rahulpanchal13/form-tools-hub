import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Doppler Effect (Sound Frequency Shift) Calculator",
  description:
    "Calculate observed sound frequency f' using Doppler Effect formula f' = f · (v ± vo)/(v ∓ vs) for approaching and receding source/observer.",
  keywords: [
    "doppler effect frequency calculator",
    "observed frequency sound physics",
    "moving source observer doppler formula",
    "jee neet waves doppler calculator",
  ],
  alternates: { canonical: "/tools/doppler-effect-calculator" },
  openGraph: {
    title: "Doppler Effect (Sound Frequency Shift) Calculator",
    description: "Calculate observed sound frequency f' using Doppler Effect formula f' = f · (v ± vo)/(v ∓ vs) for approaching and receding source/observer.",
    url: "/tools/doppler-effect-calculator",
    type: "website",
  },
};

export default function DopplerEffectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
