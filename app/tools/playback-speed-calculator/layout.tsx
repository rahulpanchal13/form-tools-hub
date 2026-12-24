import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lecture Video Playback Speed Time-Saver",
  description:
    "Calculate exact watch duration and minutes saved when watching recorded lectures or playlists at 1.25×, 1.5×, 1.75×, or 2× playback speed.",
  keywords: [
    "playback speed calculator lecture time",
    "video watch time at 1.5x 2x speed",
    "student lecture planner",
  ],
  alternates: { canonical: "/tools/playback-speed-calculator" },
  openGraph: {
    title: "Lecture Video Playback Speed Time-Saver",
    description: "Calculate exact watch duration and minutes saved when watching recorded lectures or playlists at 1.25×, 1.5×, 1.75×, or 2× playback speed.",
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
