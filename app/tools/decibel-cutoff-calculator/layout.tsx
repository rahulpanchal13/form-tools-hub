import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Decibel (dB) Gain & RC Cutoff Frequency Calculator | FormSeva Hub",
  description:
    "Convert Voltage Ratio (20 log10) and Power Ratio (10 log10) to Decibels (dB) and compute RC Low/High-Pass Cutoff Frequency fc = 1/(2πRC).",
  keywords: [
    "decibel db gain calculator",
    "rc cutoff frequency calculator",
    "bode plot corner frequency",
  ],
  alternates: { canonical: "/tools/decibel-cutoff-calculator" },
};

export default function DecibelCutoffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
