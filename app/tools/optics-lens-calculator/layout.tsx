import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Optics Lens & Mirror Formula Calculator | FormSeva Hub",
  description:
    "Solve Lens Formula (1/f = 1/v - 1/u), Mirror Formula (1/f = 1/v + 1/u), Magnification, Diopter Power, and Image Nature for Class 10–12, JEE, and NEET Physics.",
  keywords: [
    "lens formula calculator physics",
    "mirror formula magnification calculator",
    "power of lens diopter calculator",
    "jee neet ray optics calculator",
  ],
  alternates: { canonical: "/tools/optics-lens-calculator" },
};

export default function OpticsLensLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
