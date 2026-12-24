import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Periodic Table Element Lookup (1–36 Elements)",
  description:
    "Search Hydrogen (1) to Krypton (36) elements for Atomic Number, Symbol, Atomic Mass, and Category — quick Chemistry revision for Class 11–12, JEE, and NEET.",
  keywords: [
    "periodic table 1 to 36 elements mass",
    "chemistry element lookup atomic mass",
    "jee neet periodic table quick revision",
    "atomic number symbol mass finder",
  ],
  alternates: { canonical: "/tools/periodic-lookup" },
  openGraph: {
    title: "Periodic Table Element Lookup (1–36 Elements)",
    description: "Search Hydrogen (1) to Krypton (36) elements for Atomic Number, Symbol, Atomic Mass, and Category — quick Chemistry revision for Class 11–12, JEE, and NEET.",
    url: "/tools/periodic-lookup",
    type: "website",
  },
};

export default function PeriodicLookupLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
