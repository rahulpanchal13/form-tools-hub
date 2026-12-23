import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Buffer Solution & Henderson-Hasselbalch pH Calculator | FormSeva Hub",
  description:
    "Calculate Acidic & Basic Buffer pH / pOH using Henderson-Hasselbalch equation (pH = pKa + log([Salt]/[Acid])) and convert Ka ↔ pKa for Chemistry & Pharmacy.",
  keywords: [
    "henderson hasselbalch buffer ph calculator",
    "acidic basic buffer ph chemistry",
    "pka ka converter calculator",
    "jee neet ionic equilibrium buffer",
  ],
  alternates: { canonical: "/tools/buffer-ph-calculator" },
};

export default function BufferPhLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
