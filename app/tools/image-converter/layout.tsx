import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Image Format Converter (JPG, PNG, WebP) — Free Online",
  description:
    "Convert PNG, WebP, or JPG images to exact JPG, PNG, or WebP format in 1 click inside your browser. 100% private, zero server upload.",
  keywords: [
    "png to jpg converter",
    "webp to jpg converter",
    "jpg to png online free",
    "image format converter",
  ],
  alternates: { canonical: "/tools/image-converter" },
  openGraph: {
    title: "Image Format Converter (JPG, PNG, WebP) — Free Online",
    description: "Convert PNG, WebP, or JPG images to exact JPG, PNG, or WebP format in 1 click inside your browser. 100% private, zero server upload.",
    url: "/tools/image-converter",
    type: "website",
  },
};

export default function ImageConverterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
