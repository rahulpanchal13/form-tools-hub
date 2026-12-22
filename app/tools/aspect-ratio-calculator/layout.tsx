import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aspect Ratio & Proportional Resize Calculator | FormSeva Hub",
  description:
    "Calculate simplified Aspect Ratio (16:9, 4:5, 3:4) from Width × Height and compute proportional resize dimensions for posters, photos, and slides.",
  keywords: [
    "aspect ratio calculator online",
    "proportional image resize calculator",
    "16 9 and 4 5 aspect ratio finder",
    "photo poster dimension calculator",
  ],
  alternates: { canonical: "/tools/aspect-ratio-calculator" },
};

export default function AspectRatioLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
