import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Kinetic Theory of Gases (v_rms, v_avg, v_mp) Calculator | FormSeva Hub",
  description:
    "Calculate Gas Molecular Speeds (RMS, Average, Most Probable) and Average Translational Kinetic Energy from Temperature T and Molar Mass M.",
  keywords: [
    "vrms vavg vmp gas speed calculator",
    "kinetic theory of gases calculator",
    "root mean square speed gas",
  ],
  alternates: { canonical: "/tools/ktg-speed-calculator" },
};

export default function KtgSpeedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
