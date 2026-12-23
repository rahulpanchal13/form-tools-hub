import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Control Systems 2nd-Order Damping & Overshoot | FormSeva Hub",
  description:
    "Calculate % Maximum Overshoot, Peak Time (Tp), Settling Time (Ts), and Damped Frequency (ωd) from Damping Ratio (ζ) and Natural Frequency (ωn).",
  keywords: [
    "second order control system calculator",
    "damping ratio percent overshoot settling time",
    "control systems engineering",
  ],
  alternates: { canonical: "/tools/control-system-damping" },
};

export default function ControlSystemDampingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
