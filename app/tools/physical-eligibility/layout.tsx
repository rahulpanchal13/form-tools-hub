import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Police, Army & SSC GD Physical & BMI Eligibility Checker",
  description:
    "Check your BMI, Height (cm), Weight (kg), and Chest (cm) against Gujarat Police, PSI, SSC GD, and Army Agniveer Physical Standard Test (PST) requirements.",
  keywords: [
    "gujarat police physical height weight checker",
    "ssc gd physical standard test calculator",
    "army agniveer bmi height weight chart",
    "psi constable physical eligibility checker",
  ],
  alternates: { canonical: "/tools/physical-eligibility" },
  openGraph: {
    title: "Police, Army & SSC GD Physical & BMI Eligibility Checker",
    description: "Check your BMI, Height (cm), Weight (kg), and Chest (cm) against Gujarat Police, PSI, SSC GD, and Army Agniveer Physical Standard Test (PST) requirements.",
    url: "/tools/physical-eligibility",
    type: "website",
  },
};

export default function PhysicalEligibilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
