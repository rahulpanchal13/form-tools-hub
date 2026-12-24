import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Banker's Algorithm Deadlock Safety Checker",
  description:
    "Compute Need Matrix and find a Safe Sequence using Banker's Algorithm to check whether an Operating System state is Deadlock-Safe or Unsafe.",
  keywords: [
    "bankers algorithm calculator",
    "deadlock safe sequence checker",
    "need matrix operating systems",
  ],
  alternates: { canonical: "/tools/bankers-algorithm-checker" },
  openGraph: {
    title: "Banker's Algorithm Deadlock Safety Checker",
    description: "Compute Need Matrix and find a Safe Sequence using Banker's Algorithm to check whether an Operating System state is Deadlock-Safe or Unsafe.",
    url: "/tools/bankers-algorithm-checker",
    type: "website",
  },
};

export default function BankersAlgorithmLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
