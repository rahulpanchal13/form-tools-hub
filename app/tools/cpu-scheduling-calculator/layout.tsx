import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OS CPU Scheduling (FCFS & SJF) Calculator",
  description:
    "Calculate Gantt Chart, Completion Time (CT), Turnaround Time (TAT), and Waiting Time (WT) for FCFS and Non-Preemptive SJF CPU Scheduling algorithms.",
  keywords: [
    "cpu scheduling calculator fcfs sjf",
    "turnaround time waiting time calculator",
    "operating system gantt chart generator",
  ],
  alternates: { canonical: "/tools/cpu-scheduling-calculator" },
  openGraph: {
    title: "OS CPU Scheduling (FCFS & SJF) Calculator",
    description: "Calculate Gantt Chart, Completion Time (CT), Turnaround Time (TAT), and Waiting Time (WT) for FCFS and Non-Preemptive SJF CPU Scheduling algorithms.",
    url: "/tools/cpu-scheduling-calculator",
    type: "website",
  },
};

export default function CpuSchedulingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
