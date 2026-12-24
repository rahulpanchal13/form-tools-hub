import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "ML Confusion Matrix & F1-Score Calculator",
  description:
    "Compute Accuracy, Precision, Recall, Specificity, and F1-Score from True Positives (TP), False Positives (FP), False Negatives (FN), and True Negatives (TN).",
  keywords: [
    "confusion matrix calculator",
    "precision recall f1 score calculator",
    "machine learning metrics",
  ],
  alternates: { canonical: "/tools/confusion-matrix-calculator" },
  openGraph: {
    title: "ML Confusion Matrix & F1-Score Calculator",
    description: "Compute Accuracy, Precision, Recall, Specificity, and F1-Score from True Positives (TP), False Positives (FP), False Negatives (FN), and True Negatives (TN).",
    url: "/tools/confusion-matrix-calculator",
    type: "website",
  },
};

export default function ConfusionMatrixLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
