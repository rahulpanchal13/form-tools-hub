import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Faraday's Laws of Electrolysis Calculator",
  description:
    "Calculate deposited mass w = (E·I·t)/96500, charge in Faradays, moles of electrons, and STP gas volume for Class 12 Chemistry, JEE, and NEET.",
  keywords: [
    "faraday law of electrolysis calculator",
    "mass deposited z i t 96500",
    "electrochemistry electrolysis numericals",
    "jee neet faraday calculator",
  ],
  alternates: { canonical: "/tools/faraday-electrolysis-calculator" },
  openGraph: {
    title: "Faraday's Laws of Electrolysis Calculator",
    description: "Calculate deposited mass w = (E·I·t)/96500, charge in Faradays, moles of electrons, and STP gas volume for Class 12 Chemistry, JEE, and NEET.",
    url: "/tools/faraday-electrolysis-calculator",
    type: "website",
  },
};

export default function FaradayElectrolysisLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
