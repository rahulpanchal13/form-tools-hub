"use client";

import { useMemo, useState } from "react";
import { FlaskRound } from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface ReactionItem {
  name: string;
  reagents: string;
  product: string;
  notes: string;
}

const REACTIONS: ReactionItem[] = [
  {
    name: "Wurtz Reaction",
    reagents: "2 R-X + 2 Na / Dry Ether",
    product: "R-R (Symmetrical Alkane)",
    notes: "Doubles carbon chain; best for even-carbon alkanes.",
  },
  {
    name: "Finkelstein Reaction",
    reagents: "R-Cl / R-Br + NaI / Dry Acetone",
    product: "R-I (Alkyl Iodide)",
    notes: "Halogen exchange via SN2 mechanism.",
  },
  {
    name: "Swarts Reaction",
    reagents: "R-Br / R-Cl + AgF (or Hg2F2, SbF3)",
    product: "R-F (Alkyl Fluoride)",
    notes: "Standard method to synthesize fluoroalkanes.",
  },
  {
    name: "Sandmeyer Reaction",
    reagents: "Ar-N2+ Cl- + Cu2Cl2 / HCl (or Cu2Br2, CuCN)",
    product: "Ar-Cl / Ar-Br / Ar-CN",
    notes: "Converts aryl diazonium salt into haloarene or nitrile.",
  },
  {
    name: "Friedel-Crafts Alkylation",
    reagents: "Benzene + R-Cl / Anhyd. AlCl3",
    product: "Alkylbenzene",
    notes: "Carbocation rearrangement possible; fails on strongly deactivated rings.",
  },
  {
    name: "Friedel-Crafts Acylation",
    reagents: "Benzene + R-COCl / Anhyd. AlCl3",
    product: "Aryl Ketone (Ar-CO-R)",
    notes: "No carbocation rearrangement; gives mono-acylated product.",
  },
  {
    name: "Reimer-Tiemann Reaction",
    reagents: "Phenol + CHCl3 + aq. NaOH, then H+",
    product: "Salicylaldehyde (o-hydroxybenzaldehyde)",
    notes: "Electrophile is dichlorocarbene (:CCl2).",
  },
  {
    name: "Kolbe's Reaction",
    reagents: "Phenol + NaOH, CO2 (400K, 4-7 atm), H+",
    product: "Salicylic Acid",
    notes: "Introduces -COOH ortho to -OH.",
  },
  {
    name: "Aldol Condensation",
    reagents: "Aldehyde/Ketone (with α-H) + dil. NaOH, Δ",
    product: "α,β-Unsaturated Aldehyde/Ketone",
    notes: "Requires at least one α-hydrogen.",
  },
  {
    name: "Cannizzaro Reaction",
    reagents: "Aldehyde (NO α-H) + conc. NaOH",
    product: "Alcohol + Carboxylate Salt",
    notes: "Disproportionation (e.g. HCHO, Benzaldehyde).",
  },
  {
    name: "Clemmensen Reduction",
    reagents: "Aldehyde/Ketone + Zn-Hg / conc. HCl",
    product: "Alkane (-CH2-)",
    notes: "Reduces C=O to CH2 in acidic medium.",
  },
  {
    name: "Wolff-Kishner Reduction",
    reagents: "Aldehyde/Ketone + NH2NH2, KOH / Ethylene Glycol",
    product: "Alkane (-CH2-)",
    notes: "Reduces C=O to CH2 in basic medium.",
  },
  {
    name: "Hoffmann Bromamide Degradation",
    reagents: "R-CONH2 + Br2 + 4 NaOH",
    product: "R-NH2 (1° Amine, 1 C less)",
    notes: "Step-down reaction; loses carbonyl carbon as CO3(2-).",
  },
  {
    name: "Carbylamine Test",
    reagents: "1° Amine + CHCl3 + alc. KOH, Δ",
    product: "R-NC (Isocyanide, foul smell)",
    notes: "Given only by primary (aliphatic & aromatic) amines.",
  },
];

const FUNCTIONAL_GROUPS = [
  { rank: 1, group: "Carboxylic Acid (-COOH)", prefix: "Carboxy-", suffix: "-oic acid" },
  { rank: 2, group: "Sulfonic Acid (-SO3H)", prefix: "Sulfo-", suffix: "-sulfonic acid" },
  { rank: 3, group: "Ester (-COOR)", prefix: "Alkoxycarbonyl-", suffix: "-oate" },
  { rank: 4, group: "Acid Chloride (-COCl)", prefix: "Chlorocarbonyl-", suffix: "-oyl chloride" },
  { rank: 5, group: "Amide (-CONH2)", prefix: "Carbamoyl-", suffix: "-amide" },
  { rank: 6, group: "Nitrile (-CN)", prefix: "Cyano-", suffix: "-nitrile" },
  { rank: 7, group: "Aldehyde (-CHO)", prefix: "Formyl- / Oxo-", suffix: "-al" },
  { rank: 8, group: "Ketone (>C=O)", prefix: "Oxo- / Keto-", suffix: "-one" },
  { rank: 9, group: "Alcohol (-OH)", prefix: "Hydroxy-", suffix: "-ol" },
  { rank: 10, group: "Amine (-NH2)", prefix: "Amino-", suffix: "-amine" },
];

export default function OrganicReactionsGuidePage() {
  const [tab, setTab] = useState<"reactions" | "iupac">("reactions");
  const [query, setQuery] = useState("");

  const filteredReactions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return REACTIONS;
    return REACTIONS.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.reagents.toLowerCase().includes(q) ||
        r.product.toLowerCase().includes(q) ||
        r.notes.toLowerCase().includes(q)
    );
  }, [query]);

  return (
    <div className="mx-auto max-w-5xl space-y-6 px-4 py-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          Organic Name Reactions &amp; IUPAC Priority Guide
        </h1>
        <p className="mt-1.5 text-sm text-muted-foreground">
          Fast offline revision for JEE, NEET, and Class 11–12 Organic Chemistry: search Name Reactions, Reagents, Products, and IUPAC Functional Group Priority.
        </p>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          type="button"
          variant={tab === "reactions" ? "default" : "outline"}
          onClick={() => setTab("reactions")}
        >
          Name Reactions ({REACTIONS.length})
        </Button>
        <Button
          type="button"
          variant={tab === "iupac" ? "default" : "outline"}
          onClick={() => setTab("iupac")}
        >
          IUPAC Priority Order
        </Button>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <FlaskRound className="h-4 w-4 text-primary" />
            {tab === "reactions" ? "Search Name Reactions" : "IUPAC Functional Group Priority Table"}
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {tab === "reactions" ? (
            <>
              <Input
                placeholder="Search e.g. Aldol, AlCl3, Salicylic, Amine..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="max-w-sm"
              />
              <div className="grid gap-3 md:grid-cols-2">
                {filteredReactions.map((r) => (
                  <div
                    key={r.name}
                    className="rounded-xl border border-border bg-muted/30 p-4 space-y-1.5"
                  >
                    <h2 className="font-bold text-primary">{r.name}</h2>
                    <div className="text-xs">
                      <span className="font-semibold text-foreground">Reagents: </span>
                      <span className="font-mono text-muted-foreground">{r.reagents}</span>
                    </div>
                    <div className="text-xs">
                      <span className="font-semibold text-foreground">Product: </span>
                      <span className="font-medium text-foreground">{r.product}</span>
                    </div>
                    <p className="text-[11px] text-muted-foreground">{r.notes}</p>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-border text-xs text-muted-foreground">
                    <th className="py-2 pr-3">Priority</th>
                    <th className="py-2 pr-3">Functional Group</th>
                    <th className="py-2 pr-3">Prefix (Secondary)</th>
                    <th className="py-2">Suffix (Principal)</th>
                  </tr>
                </thead>
                <tbody>
                  {FUNCTIONAL_GROUPS.map((fg) => (
                    <tr key={fg.rank} className="border-b border-border/60">
                      <td className="py-2.5 pr-3 font-mono font-bold text-primary">
                        #{fg.rank}
                      </td>
                      <td className="py-2.5 pr-3 font-medium">{fg.group}</td>
                      <td className="py-2.5 pr-3 font-mono text-xs">{fg.prefix}</td>
                      <td className="py-2.5 font-mono text-xs font-semibold">{fg.suffix}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="organic-reactions-guide"
        title="How to Revise Organic Name Reactions Quickly"
        steps={[
          "Search any reaction by its name (e.g. Cannizzaro), reagent (e.g. AlCl3, Zn-Hg), or product.",
          "Switch to the IUPAC Priority Order tab to check Prefix and Suffix names for polyfunctional compounds.",
          "Works 100% offline once loaded for last-minute exam revision.",
        ]}
        faqs={[
          {
            question: "What is the key difference between Aldol and Cannizzaro reactions?",
            answer:
              "Aldol condensation occurs in aldehydes/ketones WITH α-hydrogen in dilute base, while Cannizzaro occurs in aldehydes WITHOUT α-hydrogen in concentrated base.",
          },
          {
            question: "Which functional group has highest IUPAC priority?",
            answer:
              "Carboxylic Acid (-COOH) holds the highest priority among common organic functional groups.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/periodic-lookup", label: "Periodic Table Lookup (1–36)" },
          { href: "/tools/chemistry-calculator", label: "Chemistry Molarity & pH" },
          { href: "/tools/flashcards", label: "Study Flashcards" },
        ]}
      />
    </div>
  );
}
