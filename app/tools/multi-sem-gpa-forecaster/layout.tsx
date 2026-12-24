import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Multi-Sem GPA & Credit Forecaster",
  description:
    "Plan your remaining college semesters and credits to see the exact average SGPA needed to achieve your target CGPA at graduation.",
  keywords: [
    "multi semester cgpa forecaster",
    "required sgpa calculator college",
    "credit weighted cgpa planner",
  ],
  alternates: { canonical: "/tools/multi-sem-gpa-forecaster" },
  openGraph: {
    title: "Multi-Sem GPA & Credit Forecaster",
    description: "Plan your remaining college semesters and credits to see the exact average SGPA needed to achieve your target CGPA at graduation.",
    url: "/tools/multi-sem-gpa-forecaster",
    type: "website",
  },
};

export default function MultiSemGpaLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
