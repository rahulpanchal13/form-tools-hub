import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Unix Chmod (755) & Cron Expression Helper | FormSeva Hub",
  description:
    "Calculate Linux/Unix chmod numeric & symbolic permissions (e.g. 755 / rwxr-xr-x) and decode 5-field Cron schedules for CS & DevOps labs.",
  keywords: [
    "chmod calculator 755 rwxr-xr-x",
    "cron expression helper",
    "linux file permissions calculator",
  ],
  alternates: { canonical: "/tools/chmod-cron-helper" },
};

export default function ChmodCronLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
