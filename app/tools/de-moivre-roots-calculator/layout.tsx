import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "De Moivre's Complex Roots & Polar Form Calculator",
  description:
    "Convert z = a + bi to Polar Form (r∠θ), compute zⁿ using De Moivre's Theorem, and list all n-th roots of a complex number.",
  keywords: [
    "de moivre theorem calculator",
    "nth roots of complex number",
    "polar form r theta calculator",
  ],
  alternates: { canonical: "/tools/de-moivre-roots-calculator" },
  openGraph: {
    title: "De Moivre's Complex Roots & Polar Form Calculator",
    description: "Convert z = a + bi to Polar Form (r∠θ), compute zⁿ using De Moivre's Theorem, and list all n-th roots of a complex number.",
    url: "/tools/de-moivre-roots-calculator",
    type: "website",
  },
};

export default function DeMoivreRootsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
