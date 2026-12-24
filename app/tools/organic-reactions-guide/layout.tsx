import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Organic Name Reactions & Functional Groups Guide",
  description:
    "Quick offline revision for JEE, NEET, and Class 11–12 Organic Chemistry Name Reactions (Wurtz, Aldol, Cannizzaro, Friedel-Crafts, Sandmeyer) and IUPAC priority.",
  keywords: [
    "organic chemistry name reactions jee neet",
    "functional group priority iupac table",
    "aldol cannizzaro wurtz sandmeyer reaction",
    "class 12 organic chemistry revision",
  ],
  alternates: { canonical: "/tools/organic-reactions-guide" },
  openGraph: {
    title: "Organic Name Reactions & Functional Groups Guide",
    description: "Quick offline revision for JEE, NEET, and Class 11–12 Organic Chemistry Name Reactions (Wurtz, Aldol, Cannizzaro, Friedel-Crafts, Sandmeyer) and IUPAC priority.",
    url: "/tools/organic-reactions-guide",
    type: "website",
  },
};

export default function OrganicReactionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
