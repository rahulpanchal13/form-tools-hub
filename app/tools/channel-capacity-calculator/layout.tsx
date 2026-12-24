import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Shannon-Hartley & Nyquist Bitrate Calculator",
  description:
    "Calculate Shannon Channel Capacity (C = B log2(1 + SNR)) and Nyquist Max Bitrate (2B log2 M) for Computer Networks & Communication Systems.",
  keywords: [
    "shannon hartley channel capacity calculator",
    "nyquist bitrate calculator",
    "snr db to linear ratio",
    "computer networks capacity calculator",
  ],
  alternates: { canonical: "/tools/channel-capacity-calculator" },
  openGraph: {
    title: "Shannon-Hartley & Nyquist Bitrate Calculator",
    description: "Calculate Shannon Channel Capacity (C = B log2(1 + SNR)) and Nyquist Max Bitrate (2B log2 M) for Computer Networks & Communication Systems.",
    url: "/tools/channel-capacity-calculator",
    type: "website",
  },
};

export default function ChannelCapacityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
