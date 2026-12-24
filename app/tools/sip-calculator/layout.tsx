import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Pocket Money SIP & Savings Calculator",
  description:
    "Calculate how much your monthly pocket money or internship stipend savings can grow over 3–10 years with compound returns.",
  keywords: [
    "student sip calculator india",
    "pocket money savings calculator",
    "monthly sip return calculator",
    "compound interest calculator for students",
  ],
  alternates: { canonical: "/tools/sip-calculator" },
  openGraph: {
    title: "Student Pocket Money SIP & Savings Calculator",
    description: "Calculate how much your monthly pocket money or internship stipend savings can grow over 3–10 years with compound returns.",
    url: "/tools/sip-calculator",
    type: "website",
  },
};

export default function SipCalculatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
