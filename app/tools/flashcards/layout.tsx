import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Study Flashcards & Quick Revision Deck | FormSeva Hub",
  description:
    "Create and practice interactive flip flashcards for GPSC, UPSC, SSC, NEET, and college exams. Saved locally in your browser with zero login.",
  keywords: [
    "study flashcards online free",
    "exam revision flashcard maker",
    "gpsc upsc revision flashcards",
    "interactive flip cards for students",
  ],
  alternates: { canonical: "/tools/flashcards" },
};

export default function FlashcardsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
