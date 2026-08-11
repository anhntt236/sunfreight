export interface Salesperson {
  id: number;
  name: string;
  active: 0 | 1;
}

export const METRICS = ['calls', 'leads', 'meetings', 'new_customers', 'bookings', 'revenue'] as const;
export type MetricKey = (typeof METRICS)[number];

export const METRIC_LABELS: Record<MetricKey, string> = {
  calls: 'Số cuộc gọi',
  leads: 'KH tiềm năng',
  meetings: 'KH gặp/trao đổi',
  new_customers: 'KH mới',
  bookings: 'Booking',
  revenue: 'Doanh thu',
};

export const METRIC_SHORT: Record<MetricKey, string> = {
  calls: 'Cuộc gọi',
  leads: 'KH tiềm năng',
  meetings: 'Gặp KH',
  new_customers: 'KH mới',
  bookings: 'Booking',
  revenue: 'Doanh thu',
};

export interface MetricValue {
  target: number;
  actual: number;
  pct: number | null;
}

export interface DailyResult {
  sales_id: number;
  date: string;
  calls: number;
  leads: number;
  meetings: number;
  new_customers: number;
  bookings: number;
  revenue: number;
}

export interface WeeklyTargetRow {
  sales_id: number;
  name: string;
  calls: number;
  leads: number;
  meetings: number;
  new_customers: number;
  bookings: number;
  revenue: number;
}

export interface OverviewResponse {
  month: string;
  daysInMonth: number;
  daysElapsed: number;
  company: {
    target: number;
    actual: number;
    pct: number | null;
    projected: number | null;
    personalTargetSum: number;
  };
  perSales: {
    sales_id: number;
    name: string;
    target: number;
    actual: number;
    pct: number | null;
  }[];
}

export interface WeeklyBoardResponse {
  week: string;
  start: string;
  end: string;
  board: {
    sales_id: number;
    name: string;
    metrics: Record<MetricKey, MetricValue>;
  }[];
}

export interface SalesDetailResponse {
  person: Salesperson;
  month: string;
  revenueTarget: number;
  revenueActual: number;
  daily: DailyResult[];
  weekly: {
    week: string;
    start: string;
    end: string;
    metrics: Record<MetricKey, MetricValue>;
  }[];
}
