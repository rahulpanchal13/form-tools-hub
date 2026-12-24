import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Regex Tester & Live Pattern Matcher (CS / Coding)",
  description:
    "Test Regular Expressions (Regex) with live match highlighting, flags (g, i, m), and quick presets for Email, Phone, and Date validation.",
  keywords: [
    "regex tester online free",
    "regular expression matcher javascript",
    "email phone regex tester",
    "cs coding regex practice tool",
  ],
  alternates: { canonical: "/tools/regex-tester" },
  openGraph: {
    title: "Regex Tester & Live Pattern Matcher (CS / Coding)",
    description: "Test Regular Expressions (Regex) with live match highlighting, flags (g, i, m), and quick presets for Email, Phone, and Date validation.",
    url: "/tools/regex-tester",
    type: "website",
  },
};

export default function RegexTesterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
