import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Annuity PV & FV (Ordinary vs Annuity Due) Calculator",
  description:
    "Calculate Present Value (PV) and Future Value (FV) of Ordinary Annuities and Annuities Due for Finance, BBA, MBA & CA exams.",
  keywords: [
    "annuity pv fv calculator",
    "ordinary annuity vs annuity due",
    "time value of money finance",
  ],
  alternates: { canonical: "/tools/annuity-pv-fv-calculator" },
  openGraph: {
    title: "Annuity PV & FV (Ordinary vs Annuity Due) Calculator",
    description: "Calculate Present Value (PV) and Future Value (FV) of Ordinary Annuities and Annuities Due for Finance, BBA, MBA & CA exams.",
    url: "/tools/annuity-pv-fv-calculator",
    type: "website",
  },
};

export default function AnnuityPvFvLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
