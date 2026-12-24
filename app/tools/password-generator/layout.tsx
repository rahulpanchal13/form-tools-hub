import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Portal Strong Password Generator (OJAS, SSC, NTA)",
  description:
    "Generate strong, exam-portal compliant passwords (Uppercase + Lowercase + Numbers + Special Characters) locally in your browser using crypto randomness.",
  keywords: [
    "strong password generator for exam forms",
    "ssc ojas upsc password generator",
    "random password maker browser",
    "secure password generator free",
  ],
  alternates: { canonical: "/tools/password-generator" },
  openGraph: {
    title: "Exam Portal Strong Password Generator (OJAS, SSC, NTA)",
    description: "Generate strong, exam-portal compliant passwords (Uppercase + Lowercase + Numbers + Special Characters) locally in your browser using crypto randomness.",
    url: "/tools/password-generator",
    type: "website",
  },
};

export default function PasswordGeneratorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
