import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Morse Code Translator with Audio Beep (NCC / Electronics) | FormSeva Hub",
  description:
    "Translate Text to Morse Code (.- / -...) and Morse Code back to Text with built-in browser audio beep playback.",
  keywords: [
    "morse code translator with sound",
    "text to morse code converter",
    "morse code audio player online",
    "ncc electronics morse translator",
  ],
  alternates: { canonical: "/tools/morse-code" },
};

export default function MorseCodeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
