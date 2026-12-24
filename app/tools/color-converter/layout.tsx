import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Color Picker & HEX / RGB / HSL Converter",
  description:
    "Pick any color visually and convert between HEX, RGB, and HSL CSS formats in 1 click for Web Development labs and UI design.",
  keywords: [
    "hex to rgb hsl converter",
    "color picker online css",
    "web design color converter",
    "rgb to hex calculator",
  ],
  alternates: { canonical: "/tools/color-converter" },
  openGraph: {
    title: "Color Picker & HEX / RGB / HSL Converter",
    description: "Pick any color visually and convert between HEX, RGB, and HSL CSS formats in 1 click for Web Development labs and UI design.",
    url: "/tools/color-converter",
    type: "website",
  },
};

export default function ColorConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
