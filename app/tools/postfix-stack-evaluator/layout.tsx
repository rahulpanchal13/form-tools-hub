import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "DSA Postfix (RPN) Stack Evaluator",
  description:
    "Evaluate Reverse Polish Notation (Postfix) arithmetic expressions step-by-step with a live Stack trace for Data Structures & Algorithms.",
  keywords: [
    "postfix expression evaluator stack",
    "rpn calculator step by step",
    "data structures stack evaluation",
  ],
  alternates: { canonical: "/tools/postfix-stack-evaluator" },
  openGraph: {
    title: "DSA Postfix (RPN) Stack Evaluator",
    description: "Evaluate Reverse Polish Notation (Postfix) arithmetic expressions step-by-step with a live Stack trace for Data Structures & Algorithms.",
    url: "/tools/postfix-stack-evaluator",
    type: "website",
  },
};

export default function PostfixStackLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
