import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Number Properties & Prime Checker (Maths / Coding)",
  description:
    "Check if a number is Prime, Perfect Square, Armstrong, or Palindrome, plus find all its Divisors and Sum of Digits instantly.",
  keywords: [
    "prime number checker and divisors",
    "armstrong palindrome number checker",
    "number properties calculator",
    "coding interview number checker",
  ],
  alternates: { canonical: "/tools/number-properties" },
  openGraph: {
    title: "Number Properties & Prime Checker (Maths / Coding)",
    description: "Check if a number is Prime, Perfect Square, Armstrong, or Palindrome, plus find all its Divisors and Sum of Digits instantly.",
    url: "/tools/number-properties",
    type: "website",
  },
};

export default function NumberPropertiesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
