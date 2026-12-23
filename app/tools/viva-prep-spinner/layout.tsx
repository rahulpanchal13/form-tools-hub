import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lab Viva & Oral Mock Question Picker | FormSeva Hub",
  description:
    "Paste your viva or interview questions and practice rapid random oral questions with a live countdown timer — 100% offline for students.",
  keywords: [
    "lab viva question picker",
    "random viva mock practice timer",
    "oral exam question generator",
    "semester practical viva prep",
  ],
  alternates: { canonical: "/tools/viva-prep-spinner" },
};

export default function VivaPrepLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
