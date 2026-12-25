import type { LucideIcon } from "lucide-react";
import {
  Atom,
  Award,
  BookOpen,
  Calculator,
  Calendar,
  Camera,
  CheckSquare,
  Clock,
  Code2,
  Coins,
  Cpu,
  Crop,
  FileCheck,
  FileSpreadsheet,
  FileText,
  Files,
  FlaskConical,
  GraduationCap,
  Image as ImageIcon,
  Keyboard,
  Lock,
  Mail,
  Minimize2,
  PenTool,
  Percent,
  QrCode,
  Ruler,
  ScanText,
  Scissors,
  Sparkles,
  TrendingUp,
  Unlock,
  UserCheck,
  Wrench,
} from "lucide-react";
import type { ToolMeta } from "@/lib/tools";

export interface ToolVisual {
  Icon: LucideIcon;
  badgeClass: string;
  linkClass: string;
}

const PALETTES = {
  indigo: {
    badgeClass: "bg-indigo-500/10 text-indigo-600 dark:bg-indigo-400/15 dark:text-indigo-400",
    linkClass: "text-indigo-600 dark:text-indigo-400",
  },
  sky: {
    badgeClass: "bg-sky-500/10 text-sky-600 dark:bg-sky-400/15 dark:text-sky-400",
    linkClass: "text-sky-600 dark:text-sky-400",
  },
  rose: {
    badgeClass: "bg-rose-500/10 text-rose-600 dark:bg-rose-400/15 dark:text-rose-400",
    linkClass: "text-rose-600 dark:text-rose-400",
  },
  amber: {
    badgeClass: "bg-amber-500/10 text-amber-600 dark:bg-amber-400/15 dark:text-amber-400",
    linkClass: "text-amber-600 dark:text-amber-400",
  },
  emerald: {
    badgeClass: "bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400",
    linkClass: "text-emerald-600 dark:text-emerald-400",
  },
  violet: {
    badgeClass: "bg-violet-500/10 text-violet-600 dark:bg-violet-400/15 dark:text-violet-400",
    linkClass: "text-violet-600 dark:text-violet-400",
  },
  teal: {
    badgeClass: "bg-teal-500/10 text-teal-600 dark:bg-teal-400/15 dark:text-teal-400",
    linkClass: "text-teal-600 dark:text-teal-400",
  },
};

const ICON_RULES: { match: RegExp; Icon: LucideIcon; palette: keyof typeof PALETTES }[] = [
  { match: /photo-resizer|photo-sheet|camera-photo/, Icon: Camera, palette: "indigo" },
  { match: /kb-compressor|image-converter|aspect-ratio|exif/, Icon: Minimize2, palette: "sky" },
  { match: /photo-bg|date-on-photo|thumb/, Icon: ImageIcon, palette: "indigo" },
  { match: /signature|digital-signature|pdf-signer/, Icon: PenTool, palette: "violet" },
  { match: /crop/, Icon: Crop, palette: "sky" },
  { match: /pdf-merger|jpg-to-pdf|notes-scanner/, Icon: Files, palette: "rose" },
  { match: /pdf-splitter/, Icon: Scissors, palette: "rose" },
  { match: /pdf-unlocker/, Icon: Unlock, palette: "amber" },
  { match: /pdf-to-text|readability|word-counter|text-/, Icon: ScanText, palette: "amber" },
  { match: /pdf-/, Icon: FileCheck, palette: "rose" },
  { match: /biodata|resume|cover-letter/, Icon: UserCheck, palette: "amber" },
  { match: /front-page|lab-report|bonafide|leave-letter|essay|revision|citation|markdown/, Icon: BookOpen, palette: "amber" },
  { match: /qr-/, Icon: QrCode, palette: "teal" },
  { match: /typing/, Icon: Keyboard, palette: "teal" },
  { match: /password/, Icon: Lock, palette: "violet" },
  { match: /sgpa|cgpa|atkt|internal-marks|best-of-five|weighted-grade|rubric|scholarship/, Icon: GraduationCap, palette: "emerald" },
  { match: /percentage/, Icon: Percent, palette: "emerald" },
  { match: /age-|date-|exam-countdown|timetable|study-planner|sleep|timer|stopwatch|speech-timer|presentation-time|reading-time|download-time/, Icon: Calendar, palette: "violet" },
  { match: /attendance|checklist|tracker|habit|application|dv-/, Icon: CheckSquare, palette: "emerald" },
  { match: /gold|salary|sip|emi|loan|rent-receipt|budget|expense|reimbursement|cost-sheet|breakeven|cagr|roi|bond|depreciation|elasticity|eoq|financial|payback|working-capital|stipend|offer-compare|electricity-bill/, Icon: Coins, palette: "amber" },
  { match: /rank|merit|exam-score|omr|attempt-accuracy|aptitude|physical-eligibility/, Icon: Award, palette: "emerald" },
  { match: /chemistry|titration|buffer|ph|serial-dilution|raoults|colligative|electrochem|faraday-electro|arrhenius|enzyme|empirical|organic|periodic|vant-hoff|dna|punnett|beer-lambert/, Icon: FlaskConical, palette: "teal" },
  { match: /physics|motion|projectile|optics|snells|doppler|wave|shm|pendulum|torque|collision|work-energy|calorimetry|thermal|thermo|blackbody|bohr|binding|compton|photoelectric|rydberg|braggs|stokes|pump/, Icon: Atom, palette: "sky" },
  { match: /circuit|resistor|capacitor|opamp|bjt|rlc|rc-rl|solenoid|transformer|three-phase|timer-555|voltage-divider|decibel|control-system|beam|concrete|surveying|cpu|disk|page-replacement|cache|bankers|subnet|x86|twos-complement|parity|crc|shannon|channel-capacity/, Icon: Cpu, palette: "indigo" },
  { match: /sql|regex|base64|csv|uuid|json|chmod|bigo|dsa|postfix|truth-table|color-converter/, Icon: Code2, palette: "violet" },
  { match: /unit-converter|vernier|si-prefix/, Icon: Ruler, palette: "teal" },
  { match: /student-email/, Icon: Mail, palette: "amber" },
  { match: /viva|team-randomizer|flashcards/, Icon: Sparkles, palette: "violet" },
  { match: /clock|pacing/, Icon: Clock, palette: "sky" },
  { match: /statistics|binomial|poisson|zscore|regression|root-finding|taylor|eigenvalue/, Icon: TrendingUp, palette: "emerald" },
];

/**
 * Returns a consistent Lucide icon and Tailwind badge/link palette for any tool.
 */
export function getToolVisual(tool: ToolMeta): ToolVisual {
  for (const rule of ICON_RULES) {
    if (rule.match.test(tool.id)) {
      return { Icon: rule.Icon, ...PALETTES[rule.palette] };
    }
  }

  if (tool.category === "Image & Photo") {
    return { Icon: ImageIcon, ...PALETTES.indigo };
  }
  if (tool.category === "PDF & Docs") {
    return { Icon: FileText, ...PALETTES.rose };
  }
  if (tool.category === "Calculators") {
    return { Icon: Calculator, ...PALETTES.emerald };
  }
  return { Icon: Wrench, ...PALETTES.sky };
}
