import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Student Sleep Cycle (90-min REM) Planner | FormSeva Hub",
  description:
    "Calculate optimal student wake-up or bedtimes using 90-minute REM sleep cycles (4, 5, or 6 cycles) so you wake up refreshed on exam days.",
  keywords: [
    "sleep cycle calculator 90 min",
    "student wake up time calculator",
    "rem sleep planner exam prep",
  ],
  alternates: { canonical: "/tools/sleep-cycle-calculator" },
};

export default function SleepCycleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
