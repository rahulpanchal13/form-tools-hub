import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cache Memory Mapping (Tag / Index / Offset) Calculator | FormSeva Hub",
  description:
    "Calculate Physical Address bits, Block Offset bits, Cache Index bits, and Tag bits for Direct-Mapped, Set-Associative, and Fully Associative Caches.",
  keywords: [
    "cache mapping tag index offset calculator",
    "computer organization architecture gate",
    "set associative cache bits calculator",
  ],
  alternates: { canonical: "/tools/cache-mapping-calculator" },
};

export default function CacheMappingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
