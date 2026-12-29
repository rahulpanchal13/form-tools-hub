"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Plus,
  RefreshCw,
  RotateCcw,
  Trash2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AdSlot } from "@/components/AdSlot";
import { SeoContentSection } from "@/components/SeoContentSection";
import { useLanguage } from "@/components/LanguageProvider";
import {
  addDaysYmd,
  formatShortDateIST,
  generateSuggestedPlan,
  getTodayIST,
  shiftMissedDaysForward,
  type GeneratedPlan,
  type StudyDay,
  type StudySubject,
} from "@/lib/studyPlanUtils";

// Preserve exact legacy key for existing Syllabus Checklist users
const STORAGE_KEY = "formseva_study_planner_v1";
const PLAN_STORAGE_KEY = "abhyas_day_study_plan_v1";

interface ChapterItem {
  id: string;
  subject: string;
  chapter: string;
  status: "pending" | "revised" | "mastered";
}

const DEFAULT_CHAPTERS: ChapterItem[] = [
  { id: "c1", subject: "Maths", chapter: "Quadratic Equations", status: "mastered" },
  { id: "c2", subject: "Maths", chapter: "Trigonometry", status: "revised" },
  { id: "c3", subject: "Physics", chapter: "Laws of Motion", status: "pending" },
  { id: "c4", subject: "Chemistry", chapter: "Atomic Structure", status: "pending" },
];

const DEFAULT_SUBJECTS: StudySubject[] = [
  { id: "s1", name: "Mathematics", weak: true },
  { id: "s2", name: "Physics", weak: true },
  { id: "s3", name: "Chemistry", weak: false },
  { id: "s4", name: "English", weak: false },
];

type CopyLang = "en" | "gu" | "hi";

const COPY: Record<
  CopyLang,
  {
    pageTitle: string;
    pageSubtitle: string;
    disclaimer: string;
    tabPlan: string;
    tabSyllabus: string;
    examDateLabel: string;
    dailyHoursLabel: string;
    subjectsLabel: string;
    addSubjectPlaceholder: string;
    addSubjectBtn: string;
    weakBadge: string;
    markWeak: string;
    updatePlanBtn: string;
    shiftMissedBtn: string;
    deleteDataBtn: string;
    deleteTitle: string;
    deletePlanOnly: string;
    deleteSyllabusOnly: string;
    deleteBoth: string;
    cancel: string;
    pastDateTitle: string;
    pastDateDesc: string;
    shortRevTitle: string;
    shortRevDesc: string;
    moreSubjectsWarn: string;
    tickWarnTitle: string;
    tickWarnDesc: string;
    replacePlanBtn: string;
    keepPlanBtn: string;
    leftoverWarn: (hrs: number) => string;
    shiftedOk: string;
    noMissedTasks: string;
    dayLabel: (n: number, date: string) => string;
    revisionDayBadge: string;
    revisionTaskTag: string;
    hoursUnit: string;
    progressLabel: string;
    syllabusTitle: string;
    subjectInputLabel: string;
    chapterInputLabel: string;
    addChapterBtn: string;
    statusPending: string;
    statusRevised: string;
    statusMastered: string;
    istBadge: string;
  }
> = {
  en: {
    pageTitle: "Study Planner & Syllabus Tracker",
    pageSubtitle: "Build a day-wise suggested plan around your exam date or track chapter-by-chapter revision.",
    disclaimer: "This is a suggested plan for study organization only — results are not guaranteed.",
    tabPlan: "Day-Wise Suggested Plan",
    tabSyllabus: "Syllabus Checklist",
    examDateLabel: "Exam Date (IST)",
    dailyHoursLabel: "Daily Study Hours",
    subjectsLabel: "Subjects (tap Weak for extra focus)",
    addSubjectPlaceholder: "Add subject (e.g. Biology)",
    addSubjectBtn: "Add",
    weakBadge: "Weak",
    markWeak: "Mark weak",
    updatePlanBtn: "Generate Suggested Plan",
    shiftMissedBtn: "Shift Missed Days Forward",
    deleteDataBtn: "Delete my data",
    deleteTitle: "Which saved data do you want to delete?",
    deletePlanOnly: "Day-Wise Plan only",
    deleteSyllabusOnly: "Syllabus Checklist only",
    deleteBoth: "Both",
    cancel: "Cancel",
    pastDateTitle: "Exam date is in the past",
    pastDateDesc: "Please pick today or a future exam date to generate a suggested plan.",
    shortRevTitle: "Exam is today or tomorrow — short revision list",
    shortRevDesc: "Focus only on quick formula and key-concept revision instead of starting new topics.",
    moreSubjectsWarn:
      "You have more subjects than available days/hours. Some subjects may receive shorter slots or fewer cycles.",
    tickWarnTitle: "Inputs changed — replace current ticked plan?",
    tickWarnDesc: "You already have completed ticks in your current plan. Updating will reset those ticks.",
    replacePlanBtn: "Replace Plan",
    keepPlanBtn: "Keep Current Plan",
    leftoverWarn: (hrs) =>
      `Not all missed tasks fit within your daily hours. ${hrs} hour(s) could not be scheduled.`,
    shiftedOk: "Missed tasks shifted forward within your daily study hour limits.",
    noMissedTasks: "No missed tasks from past days to shift.",
    dayLabel: (n, date) => `Day ${n} • ${date}`,
    revisionDayBadge: "Revision Day",
    revisionTaskTag: "Revision",
    hoursUnit: "hrs",
    progressLabel: "Completed",
    syllabusTitle: "Syllabus & Chapter Revision Checklist",
    subjectInputLabel: "Subject",
    chapterInputLabel: "Chapter / Topic",
    addChapterBtn: "Add Chapter",
    statusPending: "Pending",
    statusRevised: "↻ Revised",
    statusMastered: "✓ Mastered",
    istBadge: "India Time (IST)",
  },
  gu: {
    pageTitle: "સ્ટડી પ્લાનર અને સિલેબસ ટ્રેકર",
    pageSubtitle: "પરીક્ષાની તારીખ મુજબ દિવસ મુજબનો સૂચિત પ્લાન બનાવો અથવા પ્રકરણ મુજબ રિવિઝન ટ્રેક કરો.",
    disclaimer: "આ માત્ર અભ્યાસના આયોજન માટેનો સૂચિત પ્લાન છે — પરિણામની કોઈ ખાતરી નથી.",
    tabPlan: "દિવસ મુજબનો સૂચિત પ્લાન",
    tabSyllabus: "સિલેબસ ચેકલિસ્ટ",
    examDateLabel: "પરીક્ષાની તારીખ (IST)",
    dailyHoursLabel: "રોજના અભ્યાસના કલાક",
    subjectsLabel: "વિષયો (વધુ ધ્યાન માટે 'નબળો' પસંદ કરો)",
    addSubjectPlaceholder: "વિષય ઉમેરો (દા.ત. Biology)",
    addSubjectBtn: "ઉમેરો",
    weakBadge: "નબળો",
    markWeak: "નબળો?",
    updatePlanBtn: "સૂચિત પ્લાન બનાવો",
    shiftMissedBtn: "ચૂકી ગયેલા દિવસો આગળ ખસેડો",
    deleteDataBtn: "મારો ડેટા ડિલીટ કરો",
    deleteTitle: "તમે કયો સેવ કરેલો ડેટા ડિલીટ કરવા માંગો છો?",
    deletePlanOnly: "માત્ર દિવસ મુજબનો પ્લાન",
    deleteSyllabusOnly: "માત્ર સિલેબસ ચેકલિસ્ટ",
    deleteBoth: "બંને",
    cancel: "રદ કરો",
    pastDateTitle: "પરીક્ષાની તારીખ વીતી ગઈ છે",
    pastDateDesc: "સૂચિત પ્લાન બનાવવા માટે કૃપા કરીને આજની અથવા ભવિષ્યની તારીખ પસંદ કરો.",
    shortRevTitle: "પરીક્ષા આજે અથવા આવતીકાલે છે — ટૂંકું રિવિઝન લિસ્ટ",
    shortRevDesc: "નવા ટોપિક શરૂ કરવાને બદલે માત્ર મુખ્ય સૂત્રો અને રિવિઝન પર ધ્યાન આપો.",
    moreSubjectsWarn:
      "બાકીના દિવસો/કલાક કરતાં વિષયો વધુ છે. બધા વિષયોને ઓછો સમય મળી શકે છે.",
    tickWarnTitle: "માહિતી બદલાઈ છે — જૂનો ટિક કરેલો પ્લાન બદલવો છે?",
    tickWarnDesc: "તમારા હાલના પ્લાનમાં પૂર્ણ કરેલા ટિક છે. નવો પ્લાન બનાવવાથી ટિક જતા રહેશે.",
    replacePlanBtn: "નવો પ્લાન મૂકો",
    keepPlanBtn: "હાલનો પ્લાન રાખો",
    leftoverWarn: (hrs) =>
      `રોજના કલાકની મર્યાદામાં બધા બાકી ટાસ્ક સમાવી શકાયા નથી. ${hrs} કલાક બાકી રહ્યા છે.`,
    shiftedOk: "ચૂકી ગયેલા ટાસ્ક રોજના કલાકની મર્યાદામાં આગળ ખસેડાઈ ગયા છે.",
    noMissedTasks: "આગળ ખસેડવા માટે કોઈ બાકી ટાસ્ક નથી.",
    dayLabel: (n, date) => `દિવસ ${n} • ${date}`,
    revisionDayBadge: "રિવિઝન દિવસ",
    revisionTaskTag: "રિવિઝન",
    hoursUnit: "કલાક",
    progressLabel: "પૂર્ણ",
    syllabusTitle: "સિલેબસ અને પ્રકરણ રિવિઝન ચેકલિસ્ટ",
    subjectInputLabel: "વિષય",
    chapterInputLabel: "પ્રકરણ / ટોપિક",
    addChapterBtn: "પ્રકરણ ઉમેરો",
    statusPending: "બાકી",
    statusRevised: "↻ રિવાઇઝ્ડ",
    statusMastered: "✓ પાક્કું",
    istBadge: "ભારતીય સમય (IST)",
  },
  hi: {
    pageTitle: "स्टडी प्लानर और सिलेबस ट्रैकर",
    pageSubtitle: "परीक्षा की तारीख के अनुसार दिन-वार सुझाया गया प्लान बनाएं या अध्याय-वार रिवीजन ट्रैक करें।",
    disclaimer: "यह केवल पढ़ाई की योजना के लिए एक सुझाया गया प्लान है — परिणाम की कोई गारंटी नहीं है।",
    tabPlan: "दिन-वार सुझाया गया प्लान",
    tabSyllabus: "सिलेबस चेकलिस्ट",
    examDateLabel: "परीक्षा की तारीख (IST)",
    dailyHoursLabel: "रोज़ाना पढ़ाई के घंटे",
    subjectsLabel: "विषय (ज़्यादा ध्यान के लिए 'कमज़ोर' चुनें)",
    addSubjectPlaceholder: "विषय जोड़ें (जैसे Biology)",
    addSubjectBtn: "जोड़ें",
    weakBadge: "कमज़ोर",
    markWeak: "कमज़ोर?",
    updatePlanBtn: "सुझाया गया प्लान बनाएं",
    shiftMissedBtn: "छूटे हुए दिन आगे शिफ्ट करें",
    deleteDataBtn: "मेरा डेटा हटाएं",
    deleteTitle: "आप कौन-सा सेव किया गया डेटा हटाना चाहते हैं?",
    deletePlanOnly: "केवल दिन-वार प्लान",
    deleteSyllabusOnly: "केवल सिलेबस चेकलिस्ट",
    deleteBoth: "दोनों",
    cancel: "रद्द करें",
    pastDateTitle: "परीक्षा की तारीख बीत चुकी है",
    pastDateDesc: "सुझाया गया प्लान बनाने के लिए कृपया आज या भविष्य की तारीख चुनें।",
    shortRevTitle: "परीक्षा आज या कल है — संक्षिप्त रिवीजन सूची",
    shortRevDesc: "नए टॉपिक शुरू करने के बजाय मुख्य सूत्रों और रिवीजन पर ध्यान दें।",
    moreSubjectsWarn:
      "उपलब्ध दिनों/घंटों से विषय अधिक हैं। कुछ विषयों को कम समय मिल सकता है।",
    tickWarnTitle: "इनपुट बदले गए हैं — मौजूदा टिक किया हुआ प्लान बदलें?",
    tickWarnDesc: "आपके मौजूदा प्लान में पूरे किए गए टिक हैं। नया प्लान बनाने से वे हट जाएंगे।",
    replacePlanBtn: "प्लान बदलें",
    keepPlanBtn: "मौजूदा प्लान रखें",
    leftoverWarn: (hrs) =>
      `रोज़ाना के घंटों की सीमा में सभी छूटे टास्क फिट नहीं हो सके। ${hrs} घंटे शेष रह गए।`,
    shiftedOk: "छूटे हुए टास्क आपकी दैनिक घंटे की सीमा में आगे शिफ्ट कर दिए गए।",
    noMissedTasks: "आगे शिफ्ट करने के लिए कोई छूटा हुआ टास्क नहीं है।",
    dayLabel: (n, date) => `दिन ${n} • ${date}`,
    revisionDayBadge: "रिवीजन दिन",
    revisionTaskTag: "रिवीजन",
    hoursUnit: "घंटे",
    progressLabel: "पूर्ण",
    syllabusTitle: "सिलेबस और अध्याय रिवीजन चेकलिस्ट",
    subjectInputLabel: "विषय",
    chapterInputLabel: "अध्याय / टॉपिक",
    addChapterBtn: "अध्याय जोड़ें",
    statusPending: "बाकी",
    statusRevised: "↻ रिवाइज्ड",
    statusMastered: "✓ पक्का",
    istBadge: "भारतीय समय (IST)",
  },
};

function formatHours(hours: number, lang: CopyLang): string {
  const rounded = Math.round(hours * 10) / 10;
  if (lang === "gu") return `${rounded} કલાક`;
  if (lang === "hi") return rounded === 1 ? "1 घंटा" : `${rounded} घंटे`;
  return rounded === 1 ? "1 hr" : `${rounded} hrs`;
}

function safeReadJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return null;
    return JSON.parse(raw) as T;
  } catch {
    return null;
  }
}

function safeWriteJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or blocked storage errors
  }
}

function safeRemove(key: string): void {
  try {
    localStorage.removeItem(key);
  } catch {
    // Ignore blocked storage errors
  }
}

export default function StudyPlannerPage() {
  const { lang } = useLanguage();
  const c = COPY[(lang as CopyLang) in COPY ? (lang as CopyLang) : "en"];

  const todayYmd = useMemo(() => getTodayIST(), []);

  // Tab state
  const [activeTab, setActiveTab] = useState<"plan" | "syllabus">("plan");

  // Legacy Syllabus Checklist state (key: formseva_study_planner_v1)
  const [items, setItems] = useState<ChapterItem[]>(DEFAULT_CHAPTERS);
  const [newSubject, setNewSubject] = useState("Maths");
  const [newChapter, setNewChapter] = useState("");
  const [syllabusLoaded, setSyllabusLoaded] = useState(false);

  // Day-Wise Suggested Plan state (key: abhyas_day_study_plan_v1)
  const [examDate, setExamDate] = useState<string>(() => addDaysYmd(getTodayIST(), 7));
  const [dailyHours, setDailyHours] = useState<number>(4);
  const [subjects, setSubjects] = useState<StudySubject[]>(DEFAULT_SUBJECTS);
  const [subjectInput, setSubjectInput] = useState("");
  const [plan, setPlan] = useState<GeneratedPlan>(() =>
    generateSuggestedPlan({
      todayYmd: getTodayIST(),
      examDate: addDaysYmd(getTodayIST(), 7),
      dailyHours: 4,
      subjects: DEFAULT_SUBJECTS,
    })
  );
  const [planLoaded, setPlanLoaded] = useState(false);
  const [pendingRegen, setPendingRegen] = useState(false);
  const [shiftFeedback, setShiftFeedback] = useState<{
    type: "ok" | "warn" | "info";
    text: string;
  } | null>(null);
  const [showDeleteMenu, setShowDeleteMenu] = useState(false);

  // Load legacy syllabus checklist safely
  useEffect(() => {
    const saved = safeReadJson<ChapterItem[]>(STORAGE_KEY);
    if (Array.isArray(saved) && saved.length > 0) {
      setItems(saved);
    }
    setSyllabusLoaded(true);
  }, []);

  useEffect(() => {
    if (!syllabusLoaded) return;
    safeWriteJson(STORAGE_KEY, items);
  }, [items, syllabusLoaded]);

  // Load day-wise plan safely
  useEffect(() => {
    const saved = safeReadJson<{
      examDate?: string;
      dailyHours?: number;
      subjects?: StudySubject[];
      plan?: GeneratedPlan;
    }>(PLAN_STORAGE_KEY);
    if (saved && saved.plan && Array.isArray(saved.subjects) && saved.examDate) {
      setExamDate(saved.examDate);
      setDailyHours(typeof saved.dailyHours === "number" ? saved.dailyHours : 4);
      setSubjects(saved.subjects);
      setPlan(saved.plan);
    }
    setPlanLoaded(true);
  }, []);

  useEffect(() => {
    if (!planLoaded) return;
    safeWriteJson(PLAN_STORAGE_KEY, { examDate, dailyHours, subjects, plan });
  }, [examDate, dailyHours, subjects, plan, planLoaded]);

  const hasTicks = useMemo(
    () => plan.days.some((d) => d.tasks.some((t) => t.done)),
    [plan.days]
  );

  const planProgress = useMemo(() => {
    const allTasks = plan.days.flatMap((d) => d.tasks);
    if (allTasks.length === 0) return { done: 0, total: 0, pct: 0 };
    const done = allTasks.filter((t) => t.done).length;
    return { done, total: allTasks.length, pct: Math.round((done / allTasks.length) * 100) };
  }, [plan.days]);

  const applyPlanGeneration = (
    nextExamDate: string,
    nextDailyHours: number,
    nextSubjects: StudySubject[],
    force = false
  ) => {
    setShiftFeedback(null);
    if (!force && hasTicks) {
      setPendingRegen(true);
      return;
    }
    setPendingRegen(false);
    setPlan(
      generateSuggestedPlan({
        todayYmd,
        examDate: nextExamDate,
        dailyHours: nextDailyHours,
        subjects: nextSubjects,
      })
    );
  };

  const handleExamDateChange = (val: string) => {
    setExamDate(val);
    applyPlanGeneration(val, dailyHours, subjects);
  };

  const handleDailyHoursChange = (val: string) => {
    const parsed = Number(val);
    const clamped = Number.isFinite(parsed) ? Math.max(0.5, Math.min(16, parsed)) : 1;
    setDailyHours(clamped);
    applyPlanGeneration(examDate, clamped, subjects);
  };

  const handleAddSubject = () => {
    const name = subjectInput.trim();
    if (!name) return;
    const next = [...subjects, { id: `s_${Date.now()}`, name, weak: false }];
    setSubjects(next);
    setSubjectInput("");
    applyPlanGeneration(examDate, dailyHours, next);
  };

  const handleToggleWeak = (id: string) => {
    const next = subjects.map((s) => (s.id === id ? { ...s, weak: !s.weak } : s));
    setSubjects(next);
    applyPlanGeneration(examDate, dailyHours, next);
  };

  const handleRemoveSubject = (id: string) => {
    const next = subjects.filter((s) => s.id !== id);
    setSubjects(next);
    applyPlanGeneration(examDate, dailyHours, next);
  };

  const handleToggleTask = (dayDate: string, taskId: string) => {
    setPlan((prev) => ({
      ...prev,
      days: prev.days.map((d) =>
        d.date !== dayDate
          ? d
          : {
              ...d,
              tasks: d.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
            }
      ),
    }));
  };

  const handleShiftMissed = () => {
    if (plan.status !== "normal" || plan.days.length === 0) {
      setShiftFeedback({ type: "info", text: c.noMissedTasks });
      return;
    }
    const hadMissed = plan.days.some(
      (d) => d.date < todayYmd && d.tasks.some((t) => !t.done)
    );
    if (!hadMissed) {
      setShiftFeedback({ type: "info", text: c.noMissedTasks });
      return;
    }
    const result = shiftMissedDaysForward(plan.days, todayYmd, dailyHours);
    setPlan((prev) => ({
      ...prev,
      days: result.days,
      leftoverHours: result.leftoverHours,
    }));
    if (result.leftoverHours > 0) {
      setShiftFeedback({ type: "warn", text: c.leftoverWarn(result.leftoverHours) });
    } else {
      setShiftFeedback({ type: "ok", text: c.shiftedOk });
    }
  };

  const handleDeleteData = (target: "plan" | "syllabus" | "both") => {
    if (target === "plan" || target === "both") {
      safeRemove(PLAN_STORAGE_KEY);
      const resetDate = addDaysYmd(todayYmd, 7);
      setExamDate(resetDate);
      setDailyHours(4);
      setSubjects(DEFAULT_SUBJECTS);
      setPendingRegen(false);
      setShiftFeedback(null);
      setPlan(
        generateSuggestedPlan({
          todayYmd,
          examDate: resetDate,
          dailyHours: 4,
          subjects: DEFAULT_SUBJECTS,
        })
      );
    }
    if (target === "syllabus" || target === "both") {
      safeRemove(STORAGE_KEY);
      setItems(DEFAULT_CHAPTERS);
    }
    setShowDeleteMenu(false);
  };

  // Legacy syllabus helpers
  const syllabusProgress = useMemo(() => {
    if (items.length === 0) return 0;
    const score = items.reduce(
      (acc, x) => acc + (x.status === "mastered" ? 1 : x.status === "revised" ? 0.5 : 0),
      0
    );
    return Math.round((score / items.length) * 100);
  }, [items]);

  const addItem = () => {
    if (!newChapter.trim()) return;
    setItems((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        subject: newSubject.trim() || "General",
        chapter: newChapter.trim(),
        status: "pending",
      },
    ]);
    setNewChapter("");
  };

  const cycleStatus = (id: string) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next =
          item.status === "pending"
            ? "revised"
            : item.status === "revised"
            ? "mastered"
            : "pending";
        return { ...item, status: next };
      })
    );
  };

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-col items-start justify-between gap-2 sm:flex-row sm:gap-3">
        <div className="min-w-0 flex-1 space-y-1">
          <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {c.pageTitle}
          </h1>
          <p className="text-sm text-muted-foreground">{c.pageSubtitle}</p>
        </div>
        <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border bg-muted/50 px-3 py-1 text-xs font-medium text-muted-foreground">
          <Clock className="h-3.5 w-3.5" />
          {c.istBadge}: {formatShortDateIST(todayYmd)}
        </span>
      </div>

      {/* Suggested plan disclaimer */}
      <div className="flex items-start gap-2.5 rounded-xl border border-border bg-muted/40 px-3.5 py-2.5 text-xs text-foreground">
        <BookOpen className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
        <span>{c.disclaimer}</span>
      </div>

      {/* Mode Tabs + Delete Data */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <Button
            type="button"
            size="sm"
            variant={activeTab === "plan" ? "default" : "outline"}
            onClick={() => setActiveTab("plan")}
          >
            <Calendar className="mr-1.5 h-4 w-4" />
            {c.tabPlan}
          </Button>
          <Button
            type="button"
            size="sm"
            variant={activeTab === "syllabus" ? "default" : "outline"}
            onClick={() => setActiveTab("syllabus")}
          >
            <CheckCircle2 className="mr-1.5 h-4 w-4" />
            {c.tabSyllabus} ({items.length})
          </Button>
        </div>

        <Button
          type="button"
          size="sm"
          variant="outline"
          className="text-destructive hover:bg-destructive/10 hover:text-destructive"
          onClick={() => setShowDeleteMenu((v) => !v)}
        >
          <Trash2 className="mr-1.5 h-3.5 w-3.5" />
          {c.deleteDataBtn}
        </Button>
      </div>

      {/* Delete my data confirmation */}
      {showDeleteMenu && (
        <Card className="border-destructive/40 bg-destructive/5">
          <CardContent className="space-y-3 p-4">
            <p className="text-sm font-medium text-foreground">{c.deleteTitle}</p>
            <div className="flex flex-wrap gap-2">
              <Button
                type="button"
                size="sm"
                variant="destructive"
                onClick={() => handleDeleteData("plan")}
              >
                {c.deletePlanOnly}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="destructive"
                onClick={() => handleDeleteData("syllabus")}
              >
                {c.deleteSyllabusOnly}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="destructive"
                onClick={() => handleDeleteData("both")}
              >
                {c.deleteBoth}
              </Button>
              <Button
                type="button"
                size="sm"
                variant="outline"
                onClick={() => setShowDeleteMenu(false)}
              >
                {c.cancel}
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {activeTab === "plan" ? (
        <div className="space-y-5">
          {/* Inputs Card */}
          <Card>
            <CardContent className="space-y-4 p-4 sm:p-5">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <Label htmlFor="exam-date-input">{c.examDateLabel}</Label>
                  <Input
                    id="exam-date-input"
                    type="date"
                    value={examDate}
                    onChange={(e) => handleExamDateChange(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="daily-hours-input">{c.dailyHoursLabel}</Label>
                  <Input
                    id="daily-hours-input"
                    type="number"
                    min={0.5}
                    max={16}
                    step={0.5}
                    value={dailyHours}
                    onChange={(e) => handleDailyHoursChange(e.target.value)}
                  />
                </div>
              </div>

              {/* Subjects */}
              <div className="space-y-2">
                <Label>{c.subjectsLabel}</Label>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((subj) => (
                    <div
                      key={subj.id}
                      className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-sm ${
                        subj.weak
                          ? "border-amber-500/50 bg-amber-500/10 text-foreground"
                          : "border-border bg-card text-foreground"
                      }`}
                    >
                      <span className="font-medium">{subj.name}</span>
                      <button
                        type="button"
                        onClick={() => handleToggleWeak(subj.id)}
                        className={`rounded px-1.5 py-0.5 text-[11px] font-semibold transition ${
                          subj.weak
                            ? "bg-amber-500 text-white"
                            : "bg-muted text-muted-foreground hover:bg-muted/80"
                        }`}
                      >
                        {subj.weak ? c.weakBadge : c.markWeak}
                      </button>
                      <button
                        type="button"
                        onClick={() => handleRemoveSubject(subj.id)}
                        aria-label={`Remove ${subj.name}`}
                        className="ml-0.5 text-muted-foreground hover:text-destructive"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex gap-2 pt-1">
                  <Input
                    value={subjectInput}
                    onChange={(e) => setSubjectInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        handleAddSubject();
                      }
                    }}
                    placeholder={c.addSubjectPlaceholder}
                    className="min-w-0 flex-1"
                  />
                  <Button type="button" onClick={handleAddSubject} variant="secondary">
                    <Plus className="mr-1 h-4 w-4" />
                    {c.addSubjectBtn}
                  </Button>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <Button
                  type="button"
                  onClick={() => applyPlanGeneration(examDate, dailyHours, subjects)}
                >
                  <RefreshCw className="mr-1.5 h-4 w-4" />
                  {c.updatePlanBtn}
                </Button>
                <Button type="button" variant="outline" onClick={handleShiftMissed}>
                  <RotateCcw className="mr-1.5 h-4 w-4" />
                  {c.shiftMissedBtn}
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Pending replace warning when ticks exist */}
          {pendingRegen && (
            <div className="rounded-xl border border-amber-500/50 bg-amber-500/10 p-4 space-y-2.5">
              <div className="flex items-start gap-2.5">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <div className="space-y-1 text-sm">
                  <p className="font-semibold text-foreground">{c.tickWarnTitle}</p>
                  <p className="text-muted-foreground">{c.tickWarnDesc}</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => applyPlanGeneration(examDate, dailyHours, subjects, true)}
                >
                  {c.replacePlanBtn}
                </Button>
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setPendingRegen(false)}
                >
                  {c.keepPlanBtn}
                </Button>
              </div>
            </div>
          )}

          {/* Shift feedback */}
          {shiftFeedback && (
            <div
              className={`rounded-xl border px-4 py-3 text-sm ${
                shiftFeedback.type === "warn"
                  ? "border-amber-500/50 bg-amber-500/10 text-foreground"
                  : shiftFeedback.type === "ok"
                  ? "border-emerald-500/40 bg-emerald-500/10 text-foreground"
                  : "border-border bg-muted/40 text-muted-foreground"
              }`}
            >
              {shiftFeedback.text}
            </div>
          )}

          {/* Past date error */}
          {plan.status === "past" && (
            <Card className="border-destructive/50 bg-destructive/5">
              <CardContent className="flex items-start gap-3 p-4">
                <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-destructive" />
                <div className="space-y-1">
                  <p className="font-semibold text-foreground">{c.pastDateTitle}</p>
                  <p className="text-sm text-muted-foreground">{c.pastDateDesc}</p>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Short revision notice */}
          {plan.status === "short_revision" && (
            <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 p-4">
              <p className="font-semibold text-foreground">{c.shortRevTitle}</p>
              <p className="mt-1 text-sm text-muted-foreground">{c.shortRevDesc}</p>
            </div>
          )}

          {/* More subjects than days/hours notice */}
          {plan.moreSubjectsNotice && plan.status !== "past" && (
            <div className="flex items-start gap-2.5 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 text-sm text-foreground">
              <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
              <span>{c.moreSubjectsWarn}</span>
            </div>
          )}

          {/* Progress summary & Day-wise cards */}
          {plan.status !== "past" && plan.days.length > 0 && (
            <div className="space-y-4">
              {/* Total planned hours per subject */}
              <div className="rounded-xl border border-border bg-card p-3.5">
                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  {lang === "gu"
                    ? "વિષય મુજબ કુલ સૂચિત કલાક"
                    : lang === "hi"
                    ? "विषय के अनुसार कुल सुझाए गए घंटे"
                    : "Total Planned Hours per Subject"}
                </p>
                <div className="flex flex-wrap gap-2">
                  {subjects.map((subj) => {
                    const total = plan.days.reduce(
                      (sum, d) =>
                        sum +
                        d.tasks
                          .filter((t) => t.subjectId === subj.id)
                          .reduce((ts, t) => ts + t.hours, 0),
                      0
                    );
                    const rounded = Math.round(total * 10) / 10;
                    return (
                      <span
                        key={subj.id}
                        className={`inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-xs font-medium ${
                          subj.weak
                            ? "border-amber-500/40 bg-amber-500/10 text-foreground"
                            : "border-border bg-muted/40 text-foreground"
                        }`}
                      >
                        <span>{subj.name}</span>
                        {subj.weak && (
                          <span className="rounded bg-amber-500/20 px-1 py-0.5 text-[10px] font-semibold text-amber-800 dark:text-amber-300">
                            {c.weakBadge}
                          </span>
                        )}
                        <span className="font-semibold text-primary">
                          {formatHours(rounded, (lang as CopyLang) in COPY ? (lang as CopyLang) : "en")}
                        </span>
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-foreground">
                  {c.progressLabel}: {planProgress.done}/{planProgress.total} ({planProgress.pct}%)
                </span>
                <div className="h-2 w-36 overflow-hidden rounded-full bg-muted sm:w-48">
                  <div
                    className="h-full bg-primary transition-all"
                    style={{ width: `${planProgress.pct}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                {plan.days.map((day: StudyDay) => {
                  const dayHours =
                    Math.round(day.tasks.reduce((sum, t) => sum + t.hours, 0) * 100) / 100;
                  return (
                    <Card key={day.date}>
                      <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 px-4 py-3">
                        <CardTitle className="text-sm font-semibold">
                          {c.dayLabel(day.dayNumber, formatShortDateIST(day.date))}
                        </CardTitle>
                        <div className="flex items-center gap-2">
                          {day.isRevisionDay && (
                            <span className="rounded-full bg-blue-500/15 px-2.5 py-0.5 text-[11px] font-semibold text-blue-600 dark:text-blue-400">
                              {c.revisionDayBadge}
                            </span>
                          )}
                          <span className="text-xs text-muted-foreground">
                            {formatHours(dayHours, (lang as CopyLang) in COPY ? (lang as CopyLang) : "en")}
                          </span>
                        </div>
                      </CardHeader>
                      <CardContent className="space-y-2 px-4 pb-4 pt-0">
                        {day.tasks.map((task) => (
                          <label
                            key={task.id}
                            className={`flex cursor-pointer items-center justify-between gap-2 rounded-lg border px-3 py-2 text-sm transition ${
                              task.done
                                ? "border-emerald-500/40 bg-emerald-500/5 text-muted-foreground line-through"
                                : "border-border bg-background text-foreground hover:bg-muted/30"
                            }`}
                          >
                            <div className="flex min-w-0 items-center gap-2.5">
                              <input
                                type="checkbox"
                                checked={task.done}
                                onChange={() => handleToggleTask(day.date, task.id)}
                                className="h-4 w-4 shrink-0 accent-primary"
                              />
                              <span className="truncate font-medium">{task.subjectName}</span>
                              {task.weak && (
                                <span className="shrink-0 rounded bg-amber-500/15 px-1.5 py-0.5 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                                  {c.weakBadge}
                                </span>
                              )}
                              {task.isRevision && (
                                <span className="shrink-0 rounded bg-blue-500/15 px-1.5 py-0.5 text-[11px] font-medium text-blue-700 dark:text-blue-300">
                                  {c.revisionTaskTag}
                                </span>
                              )}
                            </div>
                            <span className="shrink-0 text-xs font-medium text-muted-foreground">
                              {formatHours(task.hours, (lang as CopyLang) in COPY ? (lang as CopyLang) : "en")}
                            </span>
                          </label>
                        ))}
                      </CardContent>
                    </Card>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Preserved Syllabus Checklist Tab */
        <Card>
          <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2">
            <CardTitle className="text-base">{c.syllabusTitle}</CardTitle>
            <span className="text-sm font-semibold text-primary">
              {syllabusProgress}% {c.progressLabel}
            </span>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
              <div
                className="h-full bg-primary transition-all"
                style={{ width: `${syllabusProgress}%` }}
              />
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              <div className="space-y-1">
                <Label htmlFor="syllabus-subject">{c.subjectInputLabel}</Label>
                <Input
                  id="syllabus-subject"
                  value={newSubject}
                  onChange={(e) => setNewSubject(e.target.value)}
                  placeholder="Maths"
                />
              </div>
              <div className="space-y-1 sm:col-span-2">
                <Label htmlFor="syllabus-chapter">{c.chapterInputLabel}</Label>
                <div className="flex gap-2">
                  <Input
                    id="syllabus-chapter"
                    value={newChapter}
                    onChange={(e) => setNewChapter(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addItem();
                      }
                    }}
                    placeholder="Chapter name..."
                    className="min-w-0 flex-1"
                  />
                  <Button type="button" onClick={addItem}>
                    {c.addChapterBtn}
                  </Button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-border px-3 py-2.5 text-sm"
                >
                  <div className="min-w-0 flex-1">
                    <span className="mr-2 rounded bg-muted px-2 py-0.5 text-[11px] font-semibold text-muted-foreground">
                      {item.subject}
                    </span>
                    <span className="font-medium text-foreground">{item.chapter}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      type="button"
                      size="sm"
                      variant={
                        item.status === "mastered"
                          ? "default"
                          : item.status === "revised"
                          ? "secondary"
                          : "outline"
                      }
                      onClick={() => cycleStatus(item.id)}
                    >
                      {item.status === "mastered"
                        ? c.statusMastered
                        : item.status === "revised"
                        ? c.statusRevised
                        : c.statusPending}
                    </Button>
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-8 w-8 text-muted-foreground hover:text-destructive"
                      onClick={() =>
                        setItems((prev) => prev.filter((x) => x.id !== item.id))
                      }
                      aria-label="Remove chapter"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="study-planner"
        title="How to Track Exam Syllabus & Revision Progress"
        steps={[
          "Select your exam date (in India Time) and daily study hours.",
          "Add your subjects and mark weaker subjects so they receive extra study weight.",
          "Tick completed daily tasks, or use Shift Missed Days Forward if you fall behind.",
          "Use the Syllabus Checklist tab to track chapter-by-chapter Pending, Revised, and Mastered status.",
        ]}
        faqs={[
          {
            question: "Is my existing syllabus checklist data safe?",
            answer:
              "Yes. Your chapter checklist is preserved under the Syllabus Checklist tab, separate from the day-wise suggested plan.",
          },
          {
            question: "What happens if I miss a study day?",
            answer:
              "Click Shift Missed Days Forward to reschedule unfinished past tasks into upcoming days without exceeding your daily study hour limit.",
          },
        ]}
      />
    </div>
  );
}
