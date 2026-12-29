import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Playback Speed Calculator — Watch Time at 1.25x, 1.5x, 1.75x & 2x",
  description:
    "Free Playback Speed Calculator for videos, lectures, and playlists. Instantly calculate total watch time and time saved at 1.25x, 1.5x, 1.75x, or 2x speed.",
  keywords: [
    "playback speed calculator",
    "video watch time at 1.75x speed",
    "lecture speed calculator 1.25x 1.5x 2x",
    "student lecture planner",
  ],
  alternates: { canonical: "/tools/playback-speed-calculator" },
  openGraph: {
    title: "Playback Speed Calculator — Watch Time at 1.25x, 1.5x, 1.75x & 2x",
    description:
      "Free Playback Speed Calculator for videos, lectures, and playlists. Instantly calculate total watch time and time saved at 1.25x, 1.5x, 1.75x, or 2x speed.",
    url: "/tools/playback-speed-calculator",
    type: "website",
  },
};

export default function PlaybackSpeedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
