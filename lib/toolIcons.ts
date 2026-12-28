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

export const DISPLAY_CATEGORIES = [
  "All",
  "Image & Photo",
  "PDF & Docs",
  "Exam, GPA & College",
  "Maths",
  "Statistics & Probability",
  "Science",
  "Engineering & CS",
  "Finance & Commerce",
  "Daily Utilities",
] as const;

export type DisplayCategory = (typeof DISPLAY_CATEGORIES)[number];
export type ConcreteCategory = Exclude<DisplayCategory, "All">;

const CATEGORY_BADGE_CLASSES: Record<ConcreteCategory, string> = {
  "Image & Photo":
    "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
  "PDF & Docs":
    "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
  "Exam, GPA & College":
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  Maths:
    "bg-blue-50 text-blue-700 dark:bg-blue-500/15 dark:text-blue-300",
  "Statistics & Probability":
    "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
  Science:
    "bg-teal-50 text-teal-700 dark:bg-teal-500/15 dark:text-teal-300",
  "Engineering & CS":
    "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
  "Finance & Commerce":
    "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  "Daily Utilities":
    "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
};

const DAILY_UTILITY_IDS = new Set([
  "typing-test",
  "qr-generator",
  "word-counter",
]);

export function getDisplayCategory(tool: ToolMeta): ConcreteCategory {
  if (tool.category === "Image & Photo") return "Image & Photo";
  if (tool.category === "PDF & Docs") return "PDF & Docs";
  if (DAILY_UTILITY_IDS.has(tool.id)) return "Daily Utilities";

  const id = tool.id;
  if (
    id === "age-calculator" ||
    /sgpa|cgpa|attendance|exam|omr|merit|rank|scholarship|atkt|best-of-five|weighted-grade|rubric|paper-pattern|topic-confidence|study-|viva|flashcards|application|dv-checklist|physical-eligibility|aptitude|cutoff/.test(
      id
    )
  ) {
    return "Exam, GPA & College";
  }

  if (
    /statistics|probability|binomial|poisson|zscore|regression|permutation-combination|set-theory|confusion-matrix|word-anagram/.test(
      id
    )
  ) {
    return "Statistics & Probability";
  }

  if (
    /sip|salary|emi|loan|gold|rent|budget|expense|reimbursement|cost-sheet|breakeven|cagr|roi|bond|depreciation|elasticity|eoq|financial|payback|working-capital|stipend|offer-compare|electricity-bill|ear-compound|si-ci|annuity/.test(
      id
    )
  ) {
    return "Finance & Commerce";
  }

  if (
    /circuit|resistor|capacitor|opamp|bjt|rlc|rc-rl|solenoid|transformer|three-phase|timer-555|voltage-divider|decibel|control-system|beam|concrete|surveying|cpu|disk|page-replacement|cache|bankers|subnet|x86|twos-complement|parity|crc|shannon|channel-capacity|ascii|base64|base-converter|bitwise|chmod|sql|regex|uuid|csv|color-converter|bigo|dsa|dbms|postfix|truth-table/.test(
      id
    )
  ) {
    return "Engineering & CS";
  }

  if (
    /physics|chem|titration|buffer|ph|serial-dilution|raoults|colligative|electrochem|faraday|arrhenius|enzyme|empirical|organic|periodic|vant-hoff|dna|punnett|beer-lambert|motion|projectile|optics|snells|doppler|wave|shm|pendulum|torque|collision|work-energy|calorimetry|thermal|thermo|blackbody|bohr|binding|compton|photoelectric|rydberg|braggs|stokes|pump|electric-flux|circular-motion|si-prefix|vernier/.test(
      id
    ) ||
    tool.stream === "Science (JEE/NEET)"
  ) {
    return "Science";
  }

  if (
    /date-|sleep|timer|stopwatch|timezone|unit-converter|download-time|playback-speed|running-pace|student-bmr|team-randomizer|dew-point|password-|qr-/.test(
      id
    )
  ) {
    return "Daily Utilities";
  }

  return "Maths";
}

export interface ToolVisual {
  Icon: LucideIcon;
  badgeClass: string;
  displayCategory: ConcreteCategory;
}

const ICON_RULES: { match: RegExp; Icon: LucideIcon }[] = [
  { match: /photo-resizer|photo-sheet|camera-photo/, Icon: Camera },
  { match: /kb-compressor|image-converter|aspect-ratio|exif/, Icon: Minimize2 },
  { match: /photo-bg|date-on-photo|thumb/, Icon: ImageIcon },
  { match: /signature|digital-signature|pdf-signer/, Icon: PenTool },
  { match: /crop/, Icon: Crop },
  { match: /pdf-merger|jpg-to-pdf|notes-scanner/, Icon: Files },
  { match: /pdf-splitter/, Icon: Scissors },
  { match: /pdf-unlocker/, Icon: Unlock },
  { match: /pdf-to-text|readability|word-counter|text-/, Icon: ScanText },
  { match: /pdf-/, Icon: FileCheck },
  { match: /biodata|resume|cover-letter/, Icon: UserCheck },
  { match: /front-page|lab-report|bonafide|leave-letter|essay|revision|citation|markdown/, Icon: BookOpen },
  { match: /qr-/, Icon: QrCode },
  { match: /typing/, Icon: Keyboard },
  { match: /password/, Icon: Lock },
  { match: /sgpa|cgpa|atkt|internal-marks|best-of-five|weighted-grade|rubric|scholarship/, Icon: GraduationCap },
  { match: /percentage/, Icon: Percent },
  { match: /age-|date-|exam-countdown|timetable|study-planner|sleep|timer|stopwatch|speech-timer|presentation-time|reading-time|download-time/, Icon: Calendar },
  { match: /attendance|checklist|tracker|habit|application|dv-/, Icon: CheckSquare },
  { match: /gold|salary|sip|emi|loan|rent-receipt|budget|expense|reimbursement|cost-sheet|breakeven|cagr|roi|bond|depreciation|elasticity|eoq|financial|payback|working-capital|stipend|offer-compare|electricity-bill/, Icon: Coins },
  { match: /rank|merit|exam-score|omr|attempt-accuracy|aptitude|physical-eligibility/, Icon: Award },
  { match: /chemistry|titration|buffer|ph|serial-dilution|raoults|colligative|electrochem|faraday-electro|arrhenius|enzyme|empirical|organic|periodic|vant-hoff|dna|punnett|beer-lambert/, Icon: FlaskConical },
  { match: /physics|motion|projectile|optics|snells|doppler|wave|shm|pendulum|torque|collision|work-energy|calorimetry|thermal|thermo|blackbody|bohr|binding|compton|photoelectric|rydberg|braggs|stokes|pump/, Icon: Atom },
  { match: /circuit|resistor|capacitor|opamp|bjt|rlc|rc-rl|solenoid|transformer|three-phase|timer-555|voltage-divider|decibel|control-system|beam|concrete|surveying|cpu|disk|page-replacement|cache|bankers|subnet|x86|twos-complement|parity|crc|shannon|channel-capacity/, Icon: Cpu },
  { match: /sql|regex|base64|csv|uuid|json|chmod|bigo|dsa|postfix|truth-table|color-converter/, Icon: Code2 },
  { match: /unit-converter|vernier|si-prefix/, Icon: Ruler },
  { match: /student-email/, Icon: Mail },
  { match: /viva|team-randomizer|flashcards/, Icon: Sparkles },
  { match: /clock|pacing/, Icon: Clock },
  { match: /statistics|binomial|poisson|zscore|regression|root-finding|taylor|eigenvalue/, Icon: TrendingUp },
];

/**
 * Returns a consistent Lucide icon and category-colored badge palette for any tool.
 */
export function getToolVisual(tool: ToolMeta): ToolVisual {
  const displayCategory = getDisplayCategory(tool);
  const badgeClass = CATEGORY_BADGE_CLASSES[displayCategory];

  for (const rule of ICON_RULES) {
    if (rule.match.test(tool.id)) {
      return { Icon: rule.Icon, badgeClass, displayCategory };
    }
  }

  if (tool.category === "Image & Photo") {
    return { Icon: ImageIcon, badgeClass, displayCategory };
  }
  if (tool.category === "PDF & Docs") {
    return { Icon: FileText, badgeClass, displayCategory };
  }
  if (tool.category === "Calculators") {
    return { Icon: Calculator, badgeClass, displayCategory };
  }
  return { Icon: Wrench, badgeClass, displayCategory };
}
