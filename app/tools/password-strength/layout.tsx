import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Exam Portal Password Strength Checker (Offline)",
  description:
    "Test your password strength against exam portal rules (Length ≥ 8, Uppercase, Lowercase, Digit, Symbol, No weak patterns) 100% locally in your browser.",
  keywords: [
    "password strength checker offline",
    "exam portal password validator",
    "check password strength browser",
    "strong password tester",
  ],
  alternates: { canonical: "/tools/password-strength" },
  openGraph: {
    title: "Exam Portal Password Strength Checker (Offline)",
    description: "Test your password strength against exam portal rules (Length ≥ 8, Uppercase, Lowercase, Digit, Symbol, No weak patterns) 100% locally in your browser.",
    url: "/tools/password-strength",
    type: "website",
  },
};

export default function PasswordStrengthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
