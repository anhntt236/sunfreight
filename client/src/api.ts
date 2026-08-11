import type {
  DailyResult,
  OverviewResponse,
  Salesperson,
  SalesDetailResponse,
  WeeklyBoardResponse,
  WeeklyTargetRow,
} from './types';

async function req<T>(path: string, opts?: RequestInit): Promise<T> {
  const res = await fetch(`/api${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opts,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Lỗi ${res.status}`);
  }
  return res.json();
}

export const api = {
  salespeople: () => req<Salesperson[]>('/salespeople'),
  addSalesperson: (name: string) =>
    req<Salesperson>('/salespeople', { method: 'POST', body: JSON.stringify({ name }) }),
  setSalespersonActive: (id: number, active: boolean) =>
    req(`/salespeople/${id}`, { method: 'PATCH', body: JSON.stringify({ active }) }),

  companyTarget: (month: string) => req<{ month: string; revenue_target: number }>(`/company-target?month=${month}`),
  setCompanyTarget: (month: string, revenue_target: number) =>
    req('/company-target', { method: 'PUT', body: JSON.stringify({ month, revenue_target }) }),

  personalTargets: (month: string) =>
    req<{ month: string; targets: { sales_id: number; name: string; revenue_target: number }[] }>(
      `/personal-targets?month=${month}`
    ),
  setPersonalTarget: (sales_id: number, month: string, revenue_target: number) =>
    req('/personal-targets', { method: 'PUT', body: JSON.stringify({ sales_id, month, revenue_target }) }),

  weeklyTargets: (week: string) => req<{ week: string; targets: WeeklyTargetRow[] }>(`/weekly-targets?week=${week}`),
  setWeeklyTargets: (payload: Omit<WeeklyTargetRow, 'name'> & { week: string }) =>
    req('/weekly-targets', { method: 'PUT', body: JSON.stringify(payload) }),

  dailyResults: (params: { sales_id?: number; from?: string; to?: string }) => {
    const q = new URLSearchParams();
    if (params.sales_id) q.set('sales_id', String(params.sales_id));
    if (params.from) q.set('from', params.from);
    if (params.to) q.set('to', params.to);
    return req<DailyResult[]>(`/daily-results?${q.toString()}`);
  },
  setDailyResult: (payload: DailyResult) => req('/daily-results', { method: 'PUT', body: JSON.stringify(payload) }),

  overview: (month: string) => req<OverviewResponse>(`/overview?month=${month}`),
  weeklyBoard: (week: string) => req<WeeklyBoardResponse>(`/weekly-board?week=${week}`),
  salesDetail: (id: number, month: string) => req<SalesDetailResponse>(`/sales/${id}/detail?month=${month}`),
};
