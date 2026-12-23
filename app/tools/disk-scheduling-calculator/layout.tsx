import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OS Disk Scheduling (FCFS, SSTF, SCAN) Calculator | FormSeva Hub",
  description:
    "Calculate Total Head Movement and Seek Sequence for FCFS, SSTF, and SCAN Disk Scheduling algorithms in Operating Systems.",
  keywords: [
    "disk scheduling calculator fcfs sstf scan",
    "total head movement calculator",
    "operating system seek time",
  ],
  alternates: { canonical: "/tools/disk-scheduling-calculator" },
};

export default function DiskSchedulingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
