import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Random Team & Viva Order Generator (Class / Projects)",
  description:
    "Split student names into random project teams, shuffle presentation/viva order, or pick a random student fairly in 1 click.",
  keywords: [
    "random team generator for students",
    "viva order shuffler",
    "random name picker online",
    "college project group maker",
  ],
  alternates: { canonical: "/tools/team-randomizer" },
  openGraph: {
    title: "Random Team & Viva Order Generator (Class / Projects)",
    description: "Split student names into random project teams, shuffle presentation/viva order, or pick a random student fairly in 1 click.",
    url: "/tools/team-randomizer",
    type: "website",
  },
};

export default function TeamRandomizerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
