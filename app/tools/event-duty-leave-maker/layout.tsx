import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hackathon / NCC / Sports On-Duty (OD) Leave Maker | FormSeva Hub",
  description:
    "Generate a formal On-Duty (OD) Attendance Exemption Letter for College Hackathons, TechFests, NCC, NSS, or Sports events — print PDF or copy text.",
  keywords: [
    "on duty od leave letter format college",
    "hackathon attendance exemption letter",
    "ncc nss sports duty leave application",
    "student od letter maker pdf",
  ],
  alternates: { canonical: "/tools/event-duty-leave-maker" },
};

export default function EventDutyLeaveLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
