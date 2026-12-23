"use client";

import { useMemo, useState } from "react";
import { Cpu } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ComplexityItem {
  name: string;
  category: string;
  best: string;
  average: string;
  worst: string;
  space: string;
}

const ITEMS: ComplexityItem[] = [
  { name: "Binary Search", category: "Searching", best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(1)" },
  { name: "Linear Search", category: "Searching", best: "O(1)", average: "O(n)", worst: "O(n)", space: "O(1)" },
  { name: "Quick Sort", category: "Sorting", best: "O(n log n)", average: "O(n log n)", worst: "O(n²)", space: "O(log n)" },
  { name: "Merge Sort", category: "Sorting", best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(n)" },
  { name: "Heap Sort", category: "Sorting", best: "O(n log n)", average: "O(n log n)", worst: "O(n log n)", space: "O(1)" },
  { name: "Insertion Sort", category: "Sorting", best: "O(n)", average: "O(n²)", worst: "O(n²)", space: "O(1)" },
  { name: "Bubble / Selection Sort", category: "Sorting", best: "O(n) / O(n²)", average: "O(n²)", worst: "O(n²)", space: "O(1)" },
  { name: "Array (Access / Search)", category: "Data Structure", best: "O(1) / O(1)", average: "O(1) / O(n)", worst: "O(1) / O(n)", space: "O(n)" },
  { name: "Hash Table (Insert / Search)", category: "Data Structure", best: "O(1)", average: "O(1)", worst: "O(n)", space: "O(n)" },
  { name: "Balanced BST / AVL (Search/Insert)", category: "Tree", best: "O(1)", average: "O(log n)", worst: "O(log n)", space: "O(n)" },
  { name: "BFS / DFS Graph Traversal", category: "Graph", best: "O(V + E)", average: "O(V + E)", worst: "O(V + E)", space: "O(V)" },
  { name: "Dijkstra (Min-Heap)", category: "Graph", best: "O((V + E) log V)", average: "O((V + E) log V)", worst: "O((V + E) log V)", space: "O(V)" },
];

export default function DsaComplexityGuidePage() {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return ITEMS;
    return ITEMS.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.worst.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          DSA Big-O Time &amp; Space Complexity Cheatsheet
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Quick offline Big-O reference for CS/IT engineering exams, lab vivas, and coding interviews covering Sorting, Searching, Trees, and Graphs.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <Cpu className="h-4 w-4 text-primary" />
            Search Algorithm or Data Structure
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <Input
            placeholder="Search e.g. Merge Sort, Graph, Hash, O(log n)..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="max-w-sm"
          />

          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-border text-xs text-muted-foreground">
                  <th className="py-2 pr-3">Algorithm / DS</th>
                  <th className="py-2 pr-3">Category</th>
                  <th className="py-2 pr-3">Best</th>
                  <th className="py-2 pr-3">Average</th>
                  <th className="py-2 pr-3">Worst</th>
                  <th className="py-2">Space</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((item) => (
                  <tr key={item.name} className="border-b border-border/60">
                    <td className="py-2.5 pr-3 font-semibold text-foreground">{item.name}</td>
                    <td className="py-2.5 pr-3 text-xs text-muted-foreground">{item.category}</td>
                    <td className="py-2.5 pr-3 font-mono text-xs text-emerald-600 dark:text-emerald-400">
                      {item.best}
                    </td>
                    <td className="py-2.5 pr-3 font-mono text-xs">{item.average}</td>
                    <td className="py-2.5 pr-3 font-mono text-xs text-amber-600 dark:text-amber-400">
                      {item.worst}
                    </td>
                    <td className="py-2.5 font-mono text-xs font-semibold text-primary">
                      {item.space}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="dsa-complexity-guide"
        title="How to Use the DSA Big-O Complexity Cheatsheet"
        steps={[
          "Type an algorithm name (Quick Sort, Dijkstra), category (Graph, Sorting), or Big-O bound.",
          "Compare Best, Average, Worst time complexity and Auxiliary Space complexity side-by-side.",
          "Bookmark for semester DSA viva prep and technical interview revision.",
        ]}
        faqs={[
          {
            question: "Why does Merge Sort have O(n) space while Quick Sort has O(log n)?",
            answer:
              "Merge Sort allocates temporary arrays during merging, whereas in-place Quick Sort only uses O(log n) recursion stack space on average.",
          },
          {
            question: "When is Hash Table lookup O(n)?",
            answer:
              "In the worst case when all keys collide into the same bucket, lookup degrades to O(n), though average-case with good hashing is O(1).",
          },
        ]}
        relatedLinks={[
          { href: "/tools/base-converter", label: "Binary / Hex Base Converter" },
          { href: "/tools/truth-table", label: "Boolean Truth Table" },
          { href: "/tools/bitwise-calculator", label: "Bitwise Calculator" },
        ]}
      />
    </div>
  );
}
