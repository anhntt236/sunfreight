export function fmtMoney(n: number): string {
  if (n == null || Number.isNaN(n)) return '0';
  return new Intl.NumberFormat('vi-VN').format(Math.round(n));
}

export function fmtCompact(n: number): string {
  if (n == null || Number.isNaN(n)) return '0';
  if (Math.abs(n) >= 1_000_000_000) return `${(n / 1_000_000_000).toFixed(1)} tỷ`;
  if (Math.abs(n) >= 1_000_000) return `${(n / 1_000_000).toFixed(0)} tr`;
  if (Math.abs(n) >= 1_000) return `${(n / 1_000).toFixed(0)} k`;
  return String(Math.round(n));
}

export function fmtPct(n: number | null): string {
  if (n == null) return '—';
  return `${n.toFixed(0)}%`;
}

export function todayStr(): string {
  return new Date().toISOString().slice(0, 10);
}

export function currentMonthKey(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function addMonths(month: string, delta: number): string {
  const [y, m] = month.split('-').map(Number);
  const d = new Date(y, m - 1 + delta, 1);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
}

export function monthLabel(month: string): string {
  const [y, m] = month.split('-').map(Number);
  return `Tháng ${m}/${y}`;
}

// ISO week helpers (mirrors server dateUtils.js logic)
function isoWeekInfo(date: Date): { year: number; week: number } {
  const d = new Date(Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()));
  const dayNum = (d.getUTCDay() + 6) % 7; // Mon=0..Sun=6
  d.setUTCDate(d.getUTCDate() - dayNum + 3); // Thursday of this week
  const firstThursday = new Date(Date.UTC(d.getUTCFullYear(), 0, 4));
  const firstDayNum = (firstThursday.getUTCDay() + 6) % 7;
  firstThursday.setUTCDate(firstThursday.getUTCDate() - firstDayNum + 3);
  const week = 1 + Math.round((d.getTime() - firstThursday.getTime()) / (7 * 86400000));
  return { year: d.getUTCFullYear(), week };
}

export function currentWeekKey(): string {
  const { year, week } = isoWeekInfo(new Date());
  return `${year}-W${String(week).padStart(2, '0')}`;
}

export function weekKeyOf(dateStr: string): string {
  const { year, week } = isoWeekInfo(new Date(dateStr));
  return `${year}-W${String(week).padStart(2, '0')}`;
}

export function weekRange(weekKey: string): { start: string; end: string } {
  const [yearStr, wStr] = weekKey.split('-W');
  const year = Number(yearStr);
  const week = Number(wStr);
  const jan4 = new Date(Date.UTC(year, 0, 4));
  const dayNum = (jan4.getUTCDay() + 6) % 7;
  const week1Monday = new Date(jan4);
  week1Monday.setUTCDate(jan4.getUTCDate() - dayNum);
  const start = new Date(week1Monday);
  start.setUTCDate(week1Monday.getUTCDate() + (week - 1) * 7);
  const end = new Date(start);
  end.setUTCDate(start.getUTCDate() + 6);
  const fmt = (d: Date) => d.toISOString().slice(0, 10);
  return { start: fmt(start), end: fmt(end) };
}

export function addWeeks(weekKey: string, delta: number): string {
  const { start } = weekRange(weekKey);
  const d = new Date(start);
  d.setUTCDate(d.getUTCDate() + delta * 7);
  return weekKeyOf(d.toISOString().slice(0, 10));
}

export function weekLabel(weekKey: string): string {
  const { start, end } = weekRange(weekKey);
  const fmtShort = (s: string) => {
    const [, m, day] = s.split('-');
    return `${day}/${m}`;
  };
  const wNum = weekKey.split('-W')[1];
  return `Tuần ${wNum} (${fmtShort(start)} - ${fmtShort(end)})`;
}

/** Fraction (0-1) of a given ISO week that has elapsed as of today. */
export function weekElapsedRatio(weekKey: string): number {
  const { start, end } = weekRange(weekKey);
  const today = todayStr();
  if (today < start) return 0;
  if (today > end) return 1;
  const dayIndex = (new Date(today).getTime() - new Date(start).getTime()) / 86400000 + 1;
  return dayIndex / 7;
}

/** Pace-aware status: compares actual completion % against how much time has elapsed in the period. */
export function paceStatus(pct: number | null, elapsedRatio: number): 'good' | 'warning' | 'critical' | 'neutral' {
  if (pct == null) return 'neutral';
  if (pct >= 100) return 'good';
  const expected = Math.max(elapsedRatio, 0.05) * 100;
  const ratio = pct / expected;
  if (ratio >= 0.9) return 'good';
  if (ratio >= 0.6) return 'warning';
  return 'critical';
}
