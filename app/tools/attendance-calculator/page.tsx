"use client";

import { useEffect, useMemo, useState } from "react";
import {
  AlertTriangle,
  CalendarCheck,
  CheckCircle2,
  Plus,
  RotateCcw,
  Trash2,
  Undo2,
} from "lucide-react";
import { AdSlot } from "@/components/AdSlot";
import { useLanguage } from "@/components/LanguageProvider";
import { SeoContentSection } from "@/components/SeoContentSection";
import { Alert } from "@/components/ui/alert";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface SubjectRow {
  id: string;
  name: string;
  attended: string;
  total: string;
}

const STORAGE_KEY = "abhyas_attendance_planner_v1";

const DEFAULT_SUBJECTS: SubjectRow[] = [
  { id: "sub-1", name: "Mathematics", attended: "18", total: "22" },
  { id: "sub-2", name: "Data Structures", attended: "14", total: "20" },
  { id: "sub-3", name: "Physics", attended: "21", total: "24" },
];

const PLANNER_UI = {
  en: {
    h1: "College Attendance Planner (Subject-Wise & Overall)",
    subtitle: (pct: number) =>
      `Track attendance per subject and overall, see lectures to attend or miss for ${pct}%, and save on your device.`,
    ruleNotice:
      "Colleges count attendance differently (subject-wise or overall). Check your college rule.",
    targetLabel: "Required Attendance Target (%)",
    overallTitle: "Overall Attendance",
    onTrack: "On Track",
    belowTarget: "Below Target",
    notPossibleBadge: "Not Possible",
    lecturesAttended: (a: number, t: number) => `${a} / ${t} lectures attended`,
    noLectures: "Add lectures below to calculate attendance.",
    canMiss: (n: number, pct: number) =>
      `Can miss ${n} ${n === 1 ? "lecture" : "lectures"} (stay ≥ ${pct}%)`,
    mustAttend: (n: number, pct: number) =>
      `Must attend ${n} ${n === 1 ? "lecture" : "lectures"} in a row (for ${pct}%)`,
    notPossibleMsg: "Not possible to reach 100% because at least one lecture was missed.",
    exceededWarn: "Attended lectures cannot exceed total lectures (clamped to total).",
    subjectsBelowNote: (n: number, pct: number, names: string) =>
      `${n} ${n === 1 ? "subject" : "subjects"} below ${pct}%: ${names}`,
    subjectsTitle: "Subjects",
    addSubject: "Add Subject",
    undo: "Undo",
    deleteData: "Delete my data",
    confirmDeleteMsg: "Delete all saved subjects and reset?",
    confirmDeleteBtn: "Confirm Delete",
    cancelBtn: "Cancel",
    subjectName: "Subject",
    attended: "Attended",
    total: "Total",
    presentBtn: "+1 Present",
    absentBtn: "+1 Absent",
    noDataSaved: "Saved locally on this device only (no login).",
  },
  gu: {
    h1: "કોલેજ હાજરી પ્લાનર (વિષય મુજબ અને કુલ)",
    subtitle: (pct: number) =>
      `દરેક વિષય અને કુલ હાજરી ટ્રેક કરો, ${pct}% માટે કેટલા લેક્ચર ભરવા કે છોડી શકાય તે જુઓ.`,
    ruleNotice:
      "કોલેજો હાજરી અલગ રીતે ગણે છે (વિષય મુજબ અથવા કુલ). તમારી કોલેજનો નિયમ ચકાસો.",
    targetLabel: "જરૂરી હાજરી ટાર્ગેટ (%)",
    overallTitle: "કુલ હાજરી (Overall)",
    onTrack: "ટાર્ગેટ મુજબ",
    belowTarget: "ટાર્ગેટથી ઓછી",
    notPossibleBadge: "શક્ય નથી",
    lecturesAttended: (a: number, t: number) => `${a} / ${t} લેક્ચર ભર્યા`,
    noLectures: "ગણતરી માટે નીચે વિષયના લેક્ચર ઉમેરો.",
    canMiss: (n: number, pct: number) =>
      `${n} લેક્ચર છોડી શકો છો (${pct}% જળવાઈ રહેશે)`,
    mustAttend: (n: number, pct: number) =>
      `${pct}% માટે સતત ${n} લેક્ચર ભરવા પડશે`,
    notPossibleMsg: "એક પણ લેક્ચર ચૂકી ગયા હોવાથી 100% હાજરી શક્ય નથી.",
    exceededWarn: "ભરેલા લેક્ચર કુલ લેક્ચરથી વધુ ન હોઈ શકે.",
    subjectsBelowNote: (n: number, pct: number, names: string) =>
      `${n} ${n === 1 ? "વિષય" : "વિષયો"} ${pct}% થી ઓછા છે: ${names}`,
    subjectsTitle: "વિષયો (Subjects)",
    addSubject: "વિષય ઉમેરો",
    undo: "Undo",
    deleteData: "મારો ડેટા ડિલીટ કરો",
    confirmDeleteMsg: "બધો સેવ કરેલો ડેટા ડિલીટ કરી રીસેટ કરવો છે?",
    confirmDeleteBtn: "હા, ડિલીટ કરો",
    cancelBtn: "રદ કરો",
    subjectName: "વિષય",
    attended: "ભર્યા",
    total: "કુલ",
    presentBtn: "+1 હાજર",
    absentBtn: "+1 ગેરહાજર",
    noDataSaved: "ડેટા માત્ર તમારા ડિવાઇસમાં સેવ થાય છે (લોગિન વગર).",
  },
  hi: {
    h1: "कॉलेज अटेंडेंस प्लानर (विषयवार और कुल)",
    subtitle: (pct: number) =>
      `हर विषय और कुल उपस्थिति ट्रैक करें, ${pct}% के लिए कितने लेक्चर करने या छोड़ सकते हैं देखें।`,
    ruleNotice:
      "कॉलेज उपस्थिति अलग तरह से गिनते हैं (विषयवार या कुल)। अपने कॉलेज का नियम जांचें।",
    targetLabel: "आवश्यक उपस्थिति लक्ष्य (%)",
    overallTitle: "कुल उपस्थिति (Overall)",
    onTrack: "लक्ष्य के अनुसार",
    belowTarget: "लक्ष्य से कम",
    notPossibleBadge: "संभव नहीं",
    lecturesAttended: (a: number, t: number) => `${a} / ${t} लेक्चर अटेंड किए`,
    noLectures: "गणना के लिए नीचे लेक्चर जोड़ें।",
    canMiss: (n: number, pct: number) =>
      `${n} लेक्चर छोड़ सकते हैं (${pct}% बना रहेगा)`,
    mustAttend: (n: number, pct: number) =>
      `${pct}% के लिए लगातार ${n} लेक्चर लेने होंगे`,
    notPossibleMsg: "एक भी लेक्चर छूटने पर 100% उपस्थिति संभव नहीं है।",
    exceededWarn: "अटेंड किए गए लेक्चर कुल लेक्चर से अधिक नहीं हो सकते।",
    subjectsBelowNote: (n: number, pct: number, names: string) =>
      `${n} ${n === 1 ? "विषय" : "विषय"} ${pct}% से कम है: ${names}`,
    subjectsTitle: "विषय (Subjects)",
    addSubject: "विषय जोड़ें",
    undo: "Undo",
    deleteData: "मेरा डेटा हटाएं",
    confirmDeleteMsg: "सभी सेव किए गए विषय हटाकर रीसेट करें?",
    confirmDeleteBtn: "हां, हटाएं",
    cancelBtn: "रद्द करें",
    subjectName: "विषय",
    attended: "उपस्थित",
    total: "कुल",
    presentBtn: "+1 उपस्थित",
    absentBtn: "+1 अनुपस्थित",
    noDataSaved: "डेटा केवल आपके डिवाइस में सेव होता है (बिना लॉगिन)।",
  },
} as const;

export function calcAttendanceStats(rawAttended: number, rawTotal: number, rawTarget: number) {
  const targetPct = Math.min(100, Math.max(1, Number.isFinite(rawTarget) ? rawTarget : 75));
  const safeTotal = Math.max(0, Math.floor(Number.isFinite(rawTotal) ? rawTotal : 0));
  const nonNegAttended = Math.max(0, Math.floor(Number.isFinite(rawAttended) ? rawAttended : 0));
  const exceeded = nonNegAttended > safeTotal;
  const safeAttended = Math.min(safeTotal, nonNegAttended);
  const currentPct = safeTotal > 0 ? (safeAttended / safeTotal) * 100 : 0;

  if (safeTotal === 0) {
    return {
      safeAttended,
      safeTotal,
      exceeded: false,
      currentPct: 0,
      isSafe: true,
      impossible: false,
      classesNeeded: 0,
      bunkable: 0,
    };
  }

  if (targetPct >= 100) {
    if (safeAttended < safeTotal) {
      return {
        safeAttended,
        safeTotal,
        exceeded,
        currentPct,
        isSafe: false,
        impossible: true,
        classesNeeded: 0,
        bunkable: 0,
      };
    }
    return {
      safeAttended,
      safeTotal,
      exceeded,
      currentPct: 100,
      isSafe: true,
      impossible: false,
      classesNeeded: 0,
      bunkable: 0,
    };
  }

  if (currentPct < targetPct) {
    const denom = 100 - targetPct;
    const classesNeeded =
      denom > 0
        ? Math.max(0, Math.ceil((targetPct * safeTotal - 100 * safeAttended) / denom))
        : 0;
    return {
      safeAttended,
      safeTotal,
      exceeded,
      currentPct,
      isSafe: false,
      impossible: false,
      classesNeeded,
      bunkable: 0,
    };
  }

  const bunkable = Math.max(
    0,
    Math.floor((100 * safeAttended - targetPct * safeTotal) / targetPct)
  );
  return {
    safeAttended,
    safeTotal,
    exceeded,
    currentPct,
    isSafe: true,
    impossible: false,
    classesNeeded: 0,
    bunkable,
  };
}

function parseNonNeg(val: string): number {
  const n = Number(val);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.floor(n);
}

export default function AttendanceCalculatorPage() {
  const { lang } = useLanguage();
  const ui = PLANNER_UI[lang];

  const [targetPct, setTargetPct] = useState<number>(75);
  const [subjects, setSubjects] = useState<SubjectRow[]>(DEFAULT_SUBJECTS);
  const [undoStack, setUndoStack] = useState<SubjectRow[][]>([]);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load saved planner data safely (works even if localStorage is blocked)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as {
          targetPct?: number;
          subjects?: SubjectRow[];
        };
        if (typeof parsed.targetPct === "number" && parsed.targetPct >= 1 && parsed.targetPct <= 100) {
          setTargetPct(parsed.targetPct);
        }
        if (Array.isArray(parsed.subjects) && parsed.subjects.length > 0) {
          setSubjects(parsed.subjects);
        }
      }
    } catch {
      // Storage blocked or invalid — continue in memory
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ targetPct, subjects }));
    } catch {
      // Storage blocked — ignore
    }
  }, [targetPct, subjects, hydrated]);

  function updateSubjectsWithUndo(updater: (prev: SubjectRow[]) => SubjectRow[]) {
    setSubjects((prev) => {
      setUndoStack((stack) => [...stack.slice(-19), prev]);
      return updater(prev);
    });
  }

  function handleUndo() {
    setUndoStack((stack) => {
      if (stack.length === 0) return stack;
      const last = stack[stack.length - 1];
      setSubjects(last);
      return stack.slice(0, -1);
    });
  }

  function handleMarkLecture(idx: number, present: boolean) {
    updateSubjectsWithUndo((prev) =>
      prev.map((s, i) => {
        if (i !== idx) return s;
        const a = parseNonNeg(s.attended);
        const t = parseNonNeg(s.total);
        const nextT = t + 1;
        const nextA = present ? Math.min(nextT, a + 1) : Math.min(nextT, a);
        return { ...s, attended: String(nextA), total: String(nextT) };
      })
    );
  }

  function handleAddSubject() {
    updateSubjectsWithUndo((prev) => [
      ...prev,
      {
        id: `sub-${Date.now()}`,
        name: `Subject ${prev.length + 1}`,
        attended: "0",
        total: "0",
      },
    ]);
  }

  function handleConfirmDelete() {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setTargetPct(75);
    setSubjects(DEFAULT_SUBJECTS);
    setUndoStack([]);
    setConfirmDelete(false);
  }

  const overallTotals = useMemo(() => {
    let att = 0;
    let tot = 0;
    let anyExceeded = false;
    for (const s of subjects) {
      const a = parseNonNeg(s.attended);
      const t = parseNonNeg(s.total);
      if (a > t) anyExceeded = true;
      att += Math.min(t, a);
      tot += t;
    }
    return { att, tot, anyExceeded };
  }, [subjects]);

  const overallStats = useMemo(
    () => calcAttendanceStats(overallTotals.att, overallTotals.tot, targetPct),
    [overallTotals.att, overallTotals.tot, targetPct]
  );

  const belowTargetSubjects = useMemo(
    () =>
      subjects.filter((s) => {
        const st = calcAttendanceStats(parseNonNeg(s.attended), parseNonNeg(s.total), targetPct);
        return st.safeTotal > 0 && !st.isSafe;
      }),
    [subjects, targetPct]
  );

  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-8">
      <div className="space-y-2">
        <h1 className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
          {ui.h1}
        </h1>
        <p className="text-sm text-muted-foreground">{ui.subtitle(targetPct)}</p>
        <Alert className="border-amber-500/40 bg-amber-500/10 text-xs font-medium text-amber-800 dark:text-amber-300">
          {ui.ruleNotice}
        </Alert>
      </div>

      {/* Target % & Overall Summary */}
      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <CalendarCheck className="h-5 w-5 text-primary" />
              {ui.targetLabel}
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              {[70, 75, 80, 85, 90, 100].map((pct) => (
                <Button
                  key={pct}
                  type="button"
                  size="sm"
                  variant={targetPct === pct ? "default" : "outline"}
                  onClick={() => setTargetPct(pct)}
                >
                  {pct}%
                </Button>
              ))}
              <Input
                type="number"
                min={1}
                max={100}
                value={targetPct}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (!Number.isFinite(val)) return;
                  setTargetPct(Math.min(100, Math.max(1, Math.round(val))));
                }}
                className="h-8 w-20 text-center text-sm"
                aria-label="Custom target percentage"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-border pt-3 text-xs">
              <span className="text-muted-foreground">{ui.noDataSaved}</span>
              {!confirmDelete ? (
                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={() => setConfirmDelete(true)}
                  className="text-destructive hover:text-destructive"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  {ui.deleteData}
                </Button>
              ) : (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-medium text-destructive">{ui.confirmDeleteMsg}</span>
                  <Button
                    type="button"
                    size="sm"
                    variant="destructive"
                    onClick={handleConfirmDelete}
                  >
                    {ui.confirmDeleteBtn}
                  </Button>
                  <Button
                    type="button"
                    size="sm"
                    variant="ghost"
                    onClick={() => setConfirmDelete(false)}
                  >
                    {ui.cancelBtn}
                  </Button>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="flex flex-col justify-between">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base">{ui.overallTitle}</CardTitle>
              <Badge
                variant={
                  overallStats.impossible
                    ? "destructive"
                    : overallStats.isSafe
                    ? "success"
                    : "destructive"
                }
              >
                {overallStats.impossible
                  ? ui.notPossibleBadge
                  : overallStats.isSafe
                  ? ui.onTrack
                  : ui.belowTarget}
              </Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="rounded-xl border border-border bg-muted/40 p-3 text-center">
              <div className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
                {overallStats.currentPct.toFixed(2)}%
              </div>
              <div className="mt-1 text-xs text-muted-foreground">
                {ui.lecturesAttended(overallStats.safeAttended, overallStats.safeTotal)}
              </div>
            </div>

            {overallTotals.tot === 0 ? (
              <p className="text-xs text-muted-foreground">{ui.noLectures}</p>
            ) : overallStats.impossible ? (
              <div className="flex items-start gap-2 rounded-lg border border-destructive/40 bg-destructive/10 p-2.5 text-xs font-medium text-destructive">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{ui.notPossibleMsg}</span>
              </div>
            ) : overallStats.isSafe ? (
              <div className="space-y-2">
                <div className="flex items-start gap-2 rounded-lg border border-emerald-500/30 bg-emerald-500/10 p-2.5 text-xs font-medium text-emerald-700 dark:text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{ui.canMiss(overallStats.bunkable, targetPct)}</span>
                </div>
                {belowTargetSubjects.length > 0 && (
                  <div className="flex items-start gap-2 rounded-lg border border-amber-500/40 bg-amber-500/10 p-2.5 text-xs font-medium text-amber-800 dark:text-amber-300">
                    <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      {ui.subjectsBelowNote(
                        belowTargetSubjects.length,
                        targetPct,
                        belowTargetSubjects.map((s) => s.name || "Untitled").join(", ")
                      )}
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-start gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 p-2.5 text-xs font-medium text-amber-800 dark:text-amber-300">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
                <span>{ui.mustAttend(overallStats.classesNeeded, targetPct)}</span>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Subject-Wise Planner */}
      <Card>
        <CardHeader className="flex flex-row flex-wrap items-center justify-between gap-2 space-y-0">
          <CardTitle className="text-base">{ui.subjectsTitle}</CardTitle>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              size="sm"
              variant="outline"
              disabled={undoStack.length === 0}
              onClick={handleUndo}
            >
              <Undo2 className="h-3.5 w-3.5" />
              {ui.undo}
            </Button>
            <Button type="button" size="sm" variant="secondary" onClick={handleAddSubject}>
              <Plus className="h-3.5 w-3.5" />
              {ui.addSubject}
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {subjects.map((sub, idx) => {
            const a = parseNonNeg(sub.attended);
            const t = parseNonNeg(sub.total);
            const subStats = calcAttendanceStats(a, t, targetPct);

            return (
              <div
                key={sub.id}
                className="space-y-2.5 rounded-xl border border-border bg-muted/20 p-3"
              >
                <div className="grid grid-cols-12 items-end gap-2">
                  <div className="col-span-12 space-y-1 sm:col-span-5">
                    <Label className="text-[11px] text-muted-foreground">
                      {ui.subjectName}
                    </Label>
                    <Input
                      value={sub.name}
                      onChange={(e) => {
                        const val = e.target.value;
                        setSubjects((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, name: val } : item))
                        );
                      }}
                      className="h-9 text-sm"
                    />
                  </div>
                  <div className="col-span-5 space-y-1 sm:col-span-3">
                    <Label className="text-[11px] text-muted-foreground">
                      {ui.attended}
                    </Label>
                    <Input
                      type="number"
                      min={0}
                      value={sub.attended}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (Number(val) < 0) return;
                        setSubjects((prev) =>
                          prev.map((item, i) =>
                            i === idx ? { ...item, attended: val } : item
                          )
                        );
                      }}
                      className="h-9 text-sm"
                    />
                  </div>
                  <div className="col-span-5 space-y-1 sm:col-span-3">
                    <Label className="text-[11px] text-muted-foreground">
                      {ui.total}
                    </Label>
                    <Input
                      type="number"
                      min={0}
                      value={sub.total}
                      onChange={(e) => {
                        const val = e.target.value;
                        if (Number(val) < 0) return;
                        setSubjects((prev) =>
                          prev.map((item, i) => (i === idx ? { ...item, total: val } : item))
                        );
                      }}
                      className="h-9 text-sm"
                    />
                  </div>
                  <div className="col-span-2 flex justify-end sm:col-span-1">
                    <Button
                      type="button"
                      size="icon"
                      variant="ghost"
                      className="h-9 w-9 text-muted-foreground hover:text-destructive"
                      disabled={subjects.length <= 1}
                      onClick={() =>
                        updateSubjectsWithUndo((prev) => prev.filter((_, i) => i !== idx))
                      }
                      aria-label="Remove subject"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {subStats.exceeded && (
                  <p className="text-[11px] font-medium text-amber-700 dark:text-amber-300">
                    {ui.exceededWarn}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <Badge
                      variant={
                        subStats.safeTotal === 0
                          ? "secondary"
                          : subStats.impossible
                          ? "destructive"
                          : subStats.isSafe
                          ? "success"
                          : "destructive"
                      }
                    >
                      {subStats.currentPct.toFixed(1)}%
                    </Badge>
                    <span className="font-medium text-foreground">
                      {subStats.safeTotal === 0
                        ? ui.noLectures
                        : subStats.impossible
                        ? ui.notPossibleMsg
                        : subStats.isSafe
                        ? ui.canMiss(subStats.bunkable, targetPct)
                        : ui.mustAttend(subStats.classesNeeded, targetPct)}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleMarkLecture(idx, true)}
                    >
                      {ui.presentBtn}
                    </Button>
                    <Button
                      type="button"
                      size="sm"
                      variant="outline"
                      onClick={() => handleMarkLecture(idx, false)}
                    >
                      {ui.absentBtn}
                    </Button>
                  </div>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <AdSlot variant="banner" />
      <SeoContentSection
        toolId="attendance-calculator"
        title="How to Use the College Attendance Planner (Subject-Wise & Overall)"
        steps={[
          "Add your college subjects with Attended and Total lectures so far.",
          "Set your required attendance target (75%, 80%, 85%, or any custom percentage).",
          "Use +1 Present or +1 Absent after each lecture (with Undo if you tap by mistake) to see how many lectures you must attend or can safely miss per subject and overall.",
        ]}
        faqs={[
          {
            question: "How is required classes calculated?",
            answer:
              "It solves (Attended + X) / (Total + X) >= Target% so you know the exact consecutive classes needed for each subject and overall.",
          },
          {
            question: "Can I track individual subjects and overall attendance?",
            answer:
              "Yes, add all your subjects above to see both per-subject and combined overall attendance percentages, plus lectures you can miss or must attend.",
          },
        ]}
        relatedLinks={[
          { href: "/tools/sgpa-calculator", label: "SGPA to CGPA Calc" },
          { href: "/tools/target-cgpa-calculator", label: "Target CGPA Predictor" },
          { href: "/tools/study-timer", label: "Study Timer" },
        ]}
      />
    </div>
  );
}
