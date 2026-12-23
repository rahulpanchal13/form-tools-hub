import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "RC & RL Time Constant (τ) Calculator | FormSeva Hub",
  description:
    "Calculate RC Time Constant (τ = RC), RL Time Constant (τ = L/R), and Capacitor Charging/Discharging Voltage at time t.",
  keywords: [
    "rc time constant calculator",
    "rl time constant l r calculator",
    "capacitor charging voltage formula",
  ],
  alternates: { canonical: "/tools/rc-rl-time-constant" },
};

export default function RcRlLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
