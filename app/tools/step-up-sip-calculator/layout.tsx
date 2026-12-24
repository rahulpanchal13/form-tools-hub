import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Step-Up SIP Wealth Projector",
  description:
    "Project long-term mutual fund wealth with an Annual SIP Step-Up (%). Compare Total Invested vs Estimated Returns and Final Corpus.",
  keywords: [
    "step up sip calculator india",
    "annual increment sip wealth projector",
    "mutual fund step up return",
  ],
  alternates: { canonical: "/tools/step-up-sip-calculator" },
  openGraph: {
    title: "Step-Up SIP Wealth Projector",
    description: "Project long-term mutual fund wealth with an Annual SIP Step-Up (%). Compare Total Invested vs Estimated Returns and Final Corpus.",
    url: "/tools/step-up-sip-calculator",
    type: "website",
  },
};

export default function StepUpSipLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
