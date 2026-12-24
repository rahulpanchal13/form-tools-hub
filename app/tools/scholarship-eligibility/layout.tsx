import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Scholarship Eligibility Checker (MYSY, Digital Gujarat, NSP)",
  description:
    "Check your eligibility for MYSY, Digital Gujarat Post-Matric, and NSP Central Sector scholarships by family income, category, course, and percentage.",
  keywords: [
    "mysy scholarship eligibility checker",
    "digital gujarat scholarship income limit",
    "nsp central sector scholarship eligibility",
    "gujarat student scholarship checker",
  ],
  alternates: { canonical: "/tools/scholarship-eligibility" },
  openGraph: {
    title: "Scholarship Eligibility Checker (MYSY, Digital Gujarat, NSP)",
    description: "Check your eligibility for MYSY, Digital Gujarat Post-Matric, and NSP Central Sector scholarships by family income, category, course, and percentage.",
    url: "/tools/scholarship-eligibility",
    type: "website",
  },
};

export default function ScholarshipEligibilityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
