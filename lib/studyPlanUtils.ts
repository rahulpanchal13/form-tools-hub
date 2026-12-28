export interface StudySubject {
  id: string;
  name: string;
  weak: boolean;
}

export interface StudyTask {
  id: string;
  subjectId: string;
  subjectName: string;
  weak: boolean;
  hours: number;
  isRevision: boolean;
  done: boolean;
}

export interface StudyDay {
  date: string; // YYYY-MM-DD
  dayNumber: number;
  isRevisionDay: boolean;
  tasks: StudyTask[];
}

export interface GeneratedPlan {
  status: "past" | "short_revision" | "normal";
  days: StudyDay[];
  moreSubjectsNotice: boolean;
  leftoverHours: number;
}

export function getTodayIST(now: Date = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(now);
}

function parseYmdToUtcMs(ymd: string): number {
  const [y, m, d] = ymd.split("-").map(Number);
  return Date.UTC(y, (m || 1) - 1, d || 1);
}

export function diffDaysYmd(fromYmd: string, toYmd: string): number {
  return Math.round((parseYmdToUtcMs(toYmd) - parseYmdToUtcMs(fromYmd)) / 86400000);
}

export function formatShortDateIST(ymd: string): string {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd)) return ymd;
  const dt = new Date(`${ymd}T12:00:00+05:30`);
  return new Intl.DateTimeFormat("en-IN", {
    timeZone: "Asia/Kolkata",
    weekday: "short",
    day: "numeric",
    month: "short",
  }).format(dt);
}

export function mergeDayTasks(tasks: StudyTask[]): StudyTask[] {
  const bySubject = new Map<string, StudyTask>();
  for (const t of tasks) {
    const existing = bySubject.get(t.subjectId);
    if (!existing) {
      bySubject.set(t.subjectId, { ...t });
    } else {
      bySubject.set(t.subjectId, {
        ...existing,
        hours: Math.round((existing.hours + t.hours) * 10) / 10,
        isRevision: existing.isRevision || t.isRevision,
        done: existing.done && t.done,
      });
    }
  }
  return Array.from(bySubject.values());
}

export function addDaysYmd(ymd: string, deltaDays: number): string {
  const dt = new Date(parseYmdToUtcMs(ymd) + deltaDays * 86400000);
  const y = dt.getUTCFullYear();
  const m = String(dt.getUTCMonth() + 1).padStart(2, "0");
  const d = String(dt.getUTCDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

export function generateSuggestedPlan(params: {
  todayYmd: string;
  examDate: string;
  dailyHours: number;
  subjects: StudySubject[];
}): GeneratedPlan {
  const { todayYmd, examDate, subjects } = params;
  const dailyHours = Math.max(0.5, Math.min(16, params.dailyHours || 4));
  const validSubjects = subjects.filter((s) => s.name.trim().length > 0);
  if (!examDate || validSubjects.length === 0) {
    return { status: "normal", days: [], moreSubjectsNotice: false, leftoverHours: 0 };
  }

  const daysLeft = diffDaysYmd(todayYmd, examDate);
  if (daysLeft < 0) {
    return { status: "past", days: [], moreSubjectsNotice: false, leftoverHours: 0 };
  }

  // Prioritize weak subjects first
  const ordered = [
    ...validSubjects.filter((s) => s.weak),
    ...validSubjects.filter((s) => !s.weak),
  ];

  // Exam today or tomorrow -> short revision list only, capped strictly to dailyHours
  if (daysLeft <= 1) {
    const slotCount = Math.min(ordered.length, Math.max(1, Math.floor(dailyHours * 2)));
    const perSlot = Math.max(0.5, Math.floor((dailyHours / slotCount) * 2) / 2);
    const tasks: StudyTask[] = [];
    let used = 0;
    for (let i = 0; i < ordered.length && used + 0.5 <= dailyHours; i++) {
      const h = Math.min(perSlot, Math.round((dailyHours - used) * 2) / 2);
      if (h <= 0) break;
      used += h;
      tasks.push({
        id: `rev-${todayYmd}-${i}`,
        subjectId: ordered[i].id,
        subjectName: ordered[i].name,
        weak: ordered[i].weak,
        hours: h,
        isRevision: true,
        done: false,
      });
    }
    return {
      status: "short_revision",
      days: [
        {
          date: todayYmd,
          dayNumber: 1,
          isRevisionDay: true,
          tasks,
        },
      ],
      moreSubjectsNotice: ordered.length > tasks.length,
      leftoverHours: 0,
    };
  }

  const numDays = Math.min(daysLeft, 60);
  const totalAvailableHours = numDays * dailyHours;
  const moreSubjectsNotice =
    ordered.length > numDays || ordered.length > totalAvailableHours;

  // Weighted rotation pool: weak subjects appear twice
  const weightedPool: StudySubject[] = [];
  for (const s of ordered) {
    weightedPool.push(s);
    if (s.weak) weightedPool.push(s);
  }

  const days: StudyDay[] = [];
  let poolIdx = 0;

  for (let d = 0; d < numDays; d++) {
    const date = addDaysYmd(todayYmd, d);
    const isRevisionDay = (d + 1) % 5 === 0 || d === numDays - 1;
    const tasks: StudyTask[] = [];

    // Split dailyHours into at most 2-3 clean blocks, never exceeding dailyHours
    const maxBlocks = dailyHours >= 4 ? 3 : dailyHours >= 2 ? 2 : 1;
    const blockCount = Math.min(maxBlocks, ordered.length);
    let remaining = dailyHours;

    for (let b = 0; b < blockCount && remaining >= 0.5; b++) {
      const sub = isRevisionDay
        ? ordered[(d + b) % ordered.length]
        : weightedPool[poolIdx++ % weightedPool.length];
      const rawShare = b === blockCount - 1 ? remaining : remaining / (blockCount - b);
      const hrs = Math.max(0.5, Math.min(remaining, Math.floor(rawShare * 2) / 2));
      if (hrs <= 0) break;
      remaining = Math.round((remaining - hrs) * 10) / 10;

      tasks.push({
        id: `d${d}-t${b}-${sub.id}`,
        subjectId: sub.id,
        subjectName: sub.name,
        weak: sub.weak,
        hours: hrs,
        isRevision: isRevisionDay,
        done: false,
      });
    }

    days.push({
      date,
      dayNumber: d + 1,
      isRevisionDay,
      tasks: mergeDayTasks(tasks),
    });
  }

  return {
    status: "normal",
    days,
    moreSubjectsNotice,
    leftoverHours: 0,
  };
}

export function shiftMissedDaysForward(
  days: StudyDay[],
  todayYmd: string,
  dailyHours: number
): { days: StudyDay[]; leftoverHours: number } {
  const limit = Math.max(0.5, Math.min(16, dailyHours || 4));
  const missedTasks: StudyTask[] = [];

  const updated = days.map((day) => {
    if (day.date >= todayYmd) {
      return { ...day, tasks: [...day.tasks] };
    }
    const kept: StudyTask[] = [];
    for (const t of day.tasks) {
      if (t.done) kept.push(t);
      else missedTasks.push({ ...t });
    }
    return { ...day, tasks: kept };
  });

  let leftoverHours = 0;

  for (const task of missedTasks) {
    let placed = false;
    for (const day of updated) {
      if (day.date < todayYmd) continue;
      const used = day.tasks.reduce((sum, t) => sum + t.hours, 0);
      if (used + task.hours <= limit + 1e-6) {
        day.tasks.push({ ...task, id: `${task.id}-shifted-${day.date}` });
        placed = true;
        break;
      }
    }
    if (!placed) {
      leftoverHours = Math.round((leftoverHours + task.hours) * 10) / 10;
    }
  }

  return {
    days: updated.map((d) => ({ ...d, tasks: mergeDayTasks(d.tasks) })),
    leftoverHours,
  };
}
