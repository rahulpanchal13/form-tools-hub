import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cost Sheet & COGS Builder",
  description:
    "Compute Prime Cost, Factory / Works Cost, Cost of Production (COGS), Total Cost, and Selling Price from Materials, Labor, and Overheads for B.Com & CA.",
  keywords: [
    "cost sheet calculator commerce",
    "prime cost works cost cogs calculator",
    "cost accounting ca bcom",
  ],
  alternates: { canonical: "/tools/cost-sheet-builder" },
  openGraph: {
    title: "Cost Sheet & COGS Builder",
    description: "Compute Prime Cost, Factory / Works Cost, Cost of Production (COGS), Total Cost, and Selling Price from Materials, Labor, and Overheads for B.Com & CA.",
    url: "/tools/cost-sheet-builder",
    type: "website",
  },
};

export default function CostSheetLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
