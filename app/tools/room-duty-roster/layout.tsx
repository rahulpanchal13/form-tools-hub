import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Hostel & PG Roommate Duty Roster Maker | FormSeva Hub",
  description:
    "Create a fair weekly Hostel/PG roommate duty rotation chart for room cleaning, water refill, dustbin, and common area chores — print or copy for WhatsApp.",
  keywords: [
    "hostel roommate duty roster maker",
    "pg room cleaning schedule generator",
    "weekly chores rotation chart roommates",
    "hostel duty chart pdf",
  ],
  alternates: { canonical: "/tools/room-duty-roster" },
};

export default function RoomDutyRosterLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
