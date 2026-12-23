import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Half-Life & First-Order Kinetics Calculator | FormSeva Hub",
  description:
    "Calculate remaining quantity N, decay constant λ, and mean lifetime τ from Initial Amount N₀, Elapsed Time t, and Half-Life t½ for Physics & Chemistry.",
  keywords: [
    "half life calculator physics chemistry",
    "radioactive decay n n0 calculator",
    "first order reaction rate constant calculator",
    "jee neet half life numericals",
  ],
  alternates: { canonical: "/tools/half-life-calculator" },
};

export default function HalfLifeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
