import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Word, Character & Case Counter — Free Online",
  description:
    "Count words, characters, sentences, and lines instantly. Check form character limits and convert text to UPPERCASE, lowercase, or Title Case.",
  keywords: [
    "word counter online",
    "character counter for form",
    "uppercase lowercase converter",
    "essay word count checker",
  ],
  alternates: { canonical: "/tools/word-counter" },
  openGraph: {
    title: "Word, Character & Case Counter — Free Online",
    description: "Count words, characters, sentences, and lines instantly. Check form character limits and convert text to UPPERCASE, lowercase, or Title Case.",
    url: "/tools/word-counter",
    type: "website",
  },
};

export default function WordCounterLayout({ children }: { children: React.ReactNode }) {
  return children;
}
