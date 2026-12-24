import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Education Loan EMI Calculator (Higher Studies)",
  description:
    "Calculate monthly EMI, total interest payable, and total repayment for B.Tech, MBBS, MBA, or abroad education loans in India.",
  keywords: [
    "education loan emi calculator india",
    "sbi student loan emi calculator",
    "vidya lakshmi loan calculator",
    "abroad study loan emi calculator",
  ],
  alternates: { canonical: "/tools/education-loan-emi" },
  openGraph: {
    title: "Education Loan EMI Calculator (Higher Studies)",
    description: "Calculate monthly EMI, total interest payable, and total repayment for B.Tech, MBBS, MBA, or abroad education loans in India.",
    url: "/tools/education-loan-emi",
    type: "website",
  },
};

export default function EducationLoanEmiLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
