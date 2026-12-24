import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Passport Photo Sheet Maker (4x6 & A4 Printable — 8 or 20 Photos)",
  description:
    "Create a printable 4x6 (8 photos) or A4 (20 photos) passport size photo sheet in 1 click at 300 DPI with cut lines. Save ₹50–₹100 studio charges.",
  keywords: [
    "passport photo sheet maker",
    "4x6 passport photo grid online",
    "8 passport photos on 4x6 sheet",
    "a4 passport size photo printable",
  ],
  alternates: { canonical: "/tools/photo-sheet" },
  openGraph: {
    title: "Passport Photo Sheet Maker (4x6 & A4 Printable — 8 or 20 Photos)",
    description: "Create a printable 4x6 (8 photos) or A4 (20 photos) passport size photo sheet in 1 click at 300 DPI with cut lines. Save ₹50–₹100 studio charges.",
    url: "/tools/photo-sheet",
    type: "website",
  },
};

export default function PhotoSheetLayout({ children }: { children: React.ReactNode }) {
  return children;
}
