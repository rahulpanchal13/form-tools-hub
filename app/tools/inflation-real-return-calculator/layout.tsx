import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Real Return (Fisher Eq) & Inflation Erosion Calc",
  description:
    "Calculate Real Rate of Return using Fisher's Equation (1+r)/(1+i) - 1 and future Purchasing Power of savings under annual inflation.",
  keywords: [
    "real rate of return fisher equation",
    "inflation purchasing power calculator",
    "economics finance calculator",
  ],
  alternates: { canonical: "/tools/inflation-real-return-calculator" },
  openGraph: {
    title: "Real Return (Fisher Eq) & Inflation Erosion Calc",
    description: "Calculate Real Rate of Return using Fisher's Equation (1+r)/(1+i) - 1 and future Purchasing Power of savings under annual inflation.",
    url: "/tools/inflation-real-return-calculator",
    type: "website",
  },
};

export default function InflationRealReturnLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
