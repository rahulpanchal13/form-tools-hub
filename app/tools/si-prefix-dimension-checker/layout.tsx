import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "SI Prefix & Dimension Checker",
  description:
    "Convert between SI Metric Prefixes (Tera, Giga, Mega, Kilo, Milli, Micro, Nano, Pico, Femto) and verify Physics SI base dimensions.",
  keywords: [
    "si prefix converter micro nano pico",
    "physics dimensional formula reference",
    "metric unit prefix calculator",
  ],
  alternates: { canonical: "/tools/si-prefix-dimension-checker" },
  openGraph: {
    title: "SI Prefix & Dimension Checker",
    description: "Convert between SI Metric Prefixes (Tera, Giga, Mega, Kilo, Milli, Micro, Nano, Pico, Femto) and verify Physics SI base dimensions.",
    url: "/tools/si-prefix-dimension-checker",
    type: "website",
  },
};

export default function SiPrefixDimensionLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
