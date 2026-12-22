import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scientific Calculator with History (Sin, Cos, Log, √) | FormSeva Hub",
  description:
    "Free online Scientific Calculator with sin, cos, tan, log, ln, sqrt, powers, factorial, DEG/RAD mode, and calculation history for Science & Engineering students.",
  keywords: [
    "scientific calculator online with history",
    "engineering scientific calculator deg rad",
    "sin cos tan log calculator online",
    "student scientific calculator",
  ],
  alternates: { canonical: "/tools/scientific-calculator" },
};

export default function ScientificCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
