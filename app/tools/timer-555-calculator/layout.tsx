import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "555 Timer IC (Astable & Monostable) Calculator",
  description:
    "Calculate 555 Timer Astable Frequency, Duty Cycle %, Time High/Low, and Monostable Pulse Width from R1, R2, and C for Electronics Engineering.",
  keywords: [
    "555 timer astable calculator frequency duty cycle",
    "555 monostable pulse width calculator",
    "electronics engineering 555 ic",
  ],
  alternates: { canonical: "/tools/timer-555-calculator" },
  openGraph: {
    title: "555 Timer IC (Astable & Monostable) Calculator",
    description: "Calculate 555 Timer Astable Frequency, Duty Cycle %, Time High/Low, and Monostable Pulse Width from R1, R2, and C for Electronics Engineering.",
    url: "/tools/timer-555-calculator",
    type: "website",
  },
};

export default function Timer555Layout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
