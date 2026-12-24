import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Percentage & CGPA Calculator (9.5x CBSE & 10x GTU)",
  description:
    "Convert CGPA or SPI to percentage using 9.5x (CBSE/UGC) or 10x (GTU) scale and calculate subject-wise total marks and percentage.",
  keywords: ["cgpa to percentage calculator", "gtu spi to percentage", "cbse cgpa calculator", "marks percentage calculator"],
  alternates: { canonical: "/tools/percentage-cgpa" },
  openGraph: {
    title: "Percentage & CGPA Calculator (9.5x CBSE & 10x GTU)",
    description: "Convert CGPA or SPI to percentage using 9.5x (CBSE/UGC) or 10x (GTU) scale and calculate subject-wise total marks and percentage.",
    url: "/tools/percentage-cgpa",
    type: "website",
  },
};

export default function PercentageCgpaLayout({ children }: { children: React.ReactNode }) {
  return children;
}
