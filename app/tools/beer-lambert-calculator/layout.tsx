import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Beer-Lambert Law & Spectrophotometer Calculator | FormSeva Hub",
  description:
    "Solve Beer-Lambert Law (A = ε·c·l), convert Absorbance ↔ % Transmittance, and find unknown Concentration for Chemistry & Pharmacy labs.",
  keywords: [
    "beer lambert law calculator a epsilon c l",
    "absorbance to transmittance percentage",
    "spectrophotometer concentration calculator",
    "pharmacy analytical chemistry calculator",
  ],
  alternates: { canonical: "/tools/beer-lambert-calculator" },
};

export default function BeerLambertLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
