import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Semester SGPA to CGPA & Percentage Calculator (GTU, GU, UGC)",
  description:
    "Calculate overall CGPA and percentage from Sem 1 to Sem 8 SGPAs/SPIs with credit weighting for GTU, Gujarat University, CBSE, and UGC.",
  keywords: [
    "sgpa to cgpa calculator",
    "spi to cpi calculator gtu",
    "semester cgpa calculator",
    "cgpa to percentage online",
  ],
  alternates: { canonical: "/tools/sgpa-calculator" },
  openGraph: {
    title: "Semester SGPA to CGPA & Percentage Calculator (GTU, GU, UGC)",
    description: "Calculate overall CGPA and percentage from Sem 1 to Sem 8 SGPAs/SPIs with credit weighting for GTU, Gujarat University, CBSE, and UGC.",
    url: "/tools/sgpa-calculator",
    type: "website",
  },
};

export default function SgpaCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
