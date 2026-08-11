import { useEffect, useState } from 'react';
import { useSalespeople } from '../hooks';
import { api } from '../api';
import SalesPicker from '../components/SalesPicker';
import PeriodNav from '../components/PeriodNav';
import { METRICS, METRIC_LABELS, type MetricKey } from '../types';
import type { DailyResult } from '../types';
import {
  addMonths,
  addWeeks,
  currentMonthKey,
  currentWeekKey,
  fmtMoney,
  monthLabel,
  todayStr,
  weekLabel,
  weekRange,
} from '../utils';

const emptyMetrics: Record<MetricKey, number> = {
  calls: 0,
  leads: 0,
  meetings: 0,
  new_customers: 0,
  bookings: 0,
  revenue: 0,
};

function Toast({ message }: { message: string }) {
  if (!message) return null;
  return <div className="toast">{message}</div>;
}

function DailyResultsForm() {
  const { salespeople, reload } = useSalespeople();
  const [salesId, setSalesId] = useState<number | null>(null);
  const [date, setDate] = useState(todayStr());
  const [values, setValues] = useState<Record<MetricKey, number>>(emptyMetrics);
  const [recent, setRecent] = useState<DailyResult[]>([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    if (salespeople.length && !salesId) setSalesId(salespeople[0].id);
  }, [salespeople, salesId]);

  useEffect(() => {
    if (!salesId) return;
    const to = todayStr();
    const from = new Date();
    from.setDate(from.getDate() - 13);
    api.dailyResults({ sales_id: salesId, from: from.toISOString().slice(0, 10), to }).then((rows) => {
      setRecent(rows.slice().reverse());
      const existing = rows.find((r) => r.date === date);
      setValues(existing ? { ...emptyMetrics, ...existing } : emptyMetrics);
    });
  }, [salesId, date]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  async function save() {
    if (!salesId) return;
    setSaving(true);
    try {
      await api.setDailyResult({ sales_id: salesId, date, ...values });
      setToast('Đã lưu kết quả ngày ' + date);
      const to = todayStr();
      const from = new Date();
      from.setDate(from.getDate() - 13);
      const rows = await api.dailyResults({ sales_id: salesId, from: from.toISOString().slice(0, 10), to });
      setRecent(rows.slice().reverse());
    } finally {
      setSaving(false);
    }
  }

  function loadRow(r: DailyResult) {
    setDate(r.date);
    setValues({ ...emptyMetrics, ...r });
  }

  return (
    <>
      <div className="card">
        <div className="card-title">Nhập kết quả hằng ngày</div>
        <div className="card-desc">Chọn tên và ngày, nhập số liệu thực tế trong ngày rồi bấm Lưu.</div>
        <div className="form-grid">
          <SalesPicker salespeople={salespeople} value={salesId} onChange={setSalesId} onAdded={reload} />
          <label className="field">
            Ngày
            <input type="date" value={date} max={todayStr()} onChange={(e) => setDate(e.target.value)} />
          </label>
        </div>
        <div className="form-grid">
          {METRICS.map((m) => (
            <label className="field" key={m}>
              {METRIC_LABELS[m]}
              <input
                type="number"
                min={0}
                value={values[m]}
                onChange={(e) => setValues((v) => ({ ...v, [m]: Number(e.target.value) }))}
              />
            </label>
          ))}
        </div>
        <button className="primary" disabled={!salesId || saving} onClick={save}>
          {saving ? 'Đang lưu…' : 'Lưu kết quả'}
        </button>
      </div>

      <div className="card">
        <div className="card-title">Lịch sử 14 ngày gần nhất</div>
        <div className="card-desc">Bấm vào 1 dòng để sửa lại số liệu ngày đó.</div>
        {recent.length === 0 ? (
          <div className="empty-state">Chưa có dữ liệu.</div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Ngày</th>
                  {METRICS.map((m) => (
                    <th key={m}>{METRIC_LABELS[m]}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {recent.map((r) => (
                  <tr key={r.date} onClick={() => loadRow(r)} style={{ cursor: 'pointer' }}>
                    <td className="name-cell">{r.date}</td>
                    {METRICS.map((m) => (
                      <td key={m}>{m === 'revenue' ? fmtMoney(r[m]) : r[m]}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <Toast message={toast} />
    </>
  );
}

function TargetsForm() {
  const { salespeople, reload } = useSalespeople();

  // company target
  const [companyMonth, setCompanyMonth] = useState(currentMonthKey());
  const [companyTarget, setCompanyTarget] = useState(0);
  const [companySaving, setCompanySaving] = useState(false);

  useEffect(() => {
    api.companyTarget(companyMonth).then((d) => setCompanyTarget(d.revenue_target));
  }, [companyMonth]);

  async function saveCompanyTarget() {
    setCompanySaving(true);
    try {
      await api.setCompanyTarget(companyMonth, companyTarget);
      setToast('Đã lưu mục tiêu công ty');
    } finally {
      setCompanySaving(false);
    }
  }

  // personal monthly revenue target
  const [personalMonth, setPersonalMonth] = useState(currentMonthKey());
  const [personalSalesId, setPersonalSalesId] = useState<number | null>(null);
  const [personalTarget, setPersonalTarget] = useState(0);
  const [personalSaving, setPersonalSaving] = useState(false);

  useEffect(() => {
    if (salespeople.length && !personalSalesId) setPersonalSalesId(salespeople[0].id);
  }, [salespeople, personalSalesId]);

  useEffect(() => {
    if (!personalSalesId) return;
    api.personalTargets(personalMonth).then((d) => {
      const row = d.targets.find((t) => t.sales_id === personalSalesId);
      setPersonalTarget(row ? row.revenue_target : 0);
    });
  }, [personalSalesId, personalMonth]);

  async function savePersonalTarget() {
    if (!personalSalesId) return;
    setPersonalSaving(true);
    try {
      await api.setPersonalTarget(personalSalesId, personalMonth, personalTarget);
      setToast('Đã lưu mục tiêu doanh thu cá nhân');
    } finally {
      setPersonalSaving(false);
    }
  }

  // weekly productivity targets
  const [week, setWeek] = useState(currentWeekKey());
  const [weekSalesId, setWeekSalesId] = useState<number | null>(null);
  const [weekValues, setWeekValues] = useState<Record<MetricKey, number>>(emptyMetrics);
  const [weekSaving, setWeekSaving] = useState(false);

  useEffect(() => {
    if (salespeople.length && !weekSalesId) setWeekSalesId(salespeople[0].id);
  }, [salespeople, weekSalesId]);

  useEffect(() => {
    if (!weekSalesId) return;
    api.weeklyTargets(week).then((d) => {
      const row = d.targets.find((t) => t.sales_id === weekSalesId);
      setWeekValues(row ? { ...emptyMetrics, ...row } : emptyMetrics);
    });
  }, [weekSalesId, week]);

  async function saveWeekTargets() {
    if (!weekSalesId) return;
    setWeekSaving(true);
    try {
      await api.setWeeklyTargets({ sales_id: weekSalesId, week, ...weekValues });
      setToast('Đã lưu mục tiêu tuần');
    } finally {
      setWeekSaving(false);
    }
  }

  const [toast, setToast] = useState('');
  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  return (
    <>
      <div className="card">
        <div className="card-title">Mục tiêu tổng công ty (Performance)</div>
        <div className="card-desc">Doanh thu mục tiêu toàn công ty theo tháng.</div>
        <div className="row" style={{ marginBottom: 14 }}>
          <PeriodNav
            label={monthLabel(companyMonth)}
            onPrev={() => setCompanyMonth(addMonths(companyMonth, -1))}
            onNext={() => setCompanyMonth(addMonths(companyMonth, 1))}
          />
        </div>
        <div className="form-grid">
          <label className="field">
            Mục tiêu doanh thu (đ)
            <input type="number" min={0} value={companyTarget} onChange={(e) => setCompanyTarget(Number(e.target.value))} />
          </label>
        </div>
        <button className="primary" disabled={companySaving} onClick={saveCompanyTarget}>
          {companySaving ? 'Đang lưu…' : 'Lưu mục tiêu công ty'}
        </button>
      </div>

      <div className="card">
        <div className="card-title">Mục tiêu doanh thu cá nhân theo tháng (Performance)</div>
        <div className="card-desc">Mỗi sales tự đặt mục tiêu doanh thu của mình cho tháng.</div>
        <div className="form-grid">
          <SalesPicker salespeople={salespeople} value={personalSalesId} onChange={setPersonalSalesId} onAdded={reload} />
        </div>
        <div className="row" style={{ marginBottom: 14 }}>
          <PeriodNav
            label={monthLabel(personalMonth)}
            onPrev={() => setPersonalMonth(addMonths(personalMonth, -1))}
            onNext={() => setPersonalMonth(addMonths(personalMonth, 1))}
          />
        </div>
        <div className="form-grid">
          <label className="field">
            Mục tiêu doanh thu (đ)
            <input
              type="number"
              min={0}
              value={personalTarget}
              onChange={(e) => setPersonalTarget(Number(e.target.value))}
            />
          </label>
        </div>
        <button className="primary" disabled={!personalSalesId || personalSaving} onClick={savePersonalTarget}>
          {personalSaving ? 'Đang lưu…' : 'Lưu mục tiêu cá nhân'}
        </button>
      </div>

      <div className="card">
        <div className="card-title">Mục tiêu hằng tuần (Productivity)</div>
        <div className="card-desc">
          Số cuộc gọi, KH tiềm năng, KH gặp trao đổi, KH mới, booking, doanh thu — đặt mục tiêu cho từng tuần.
        </div>
        <div className="form-grid">
          <SalesPicker salespeople={salespeople} value={weekSalesId} onChange={setWeekSalesId} onAdded={reload} />
        </div>
        <div className="row" style={{ marginBottom: 14 }}>
          <PeriodNav
            label={weekLabel(week)}
            onPrev={() => setWeek(addWeeks(week, -1))}
            onNext={() => setWeek(addWeeks(week, 1))}
            onToday={() => setWeek(currentWeekKey())}
          />
        </div>
        <div className="hint">{weekRange(week).start} — {weekRange(week).end}</div>
        <div className="form-grid">
          {METRICS.map((m) => (
            <label className="field" key={m}>
              {METRIC_LABELS[m]}
              <input
                type="number"
                min={0}
                value={weekValues[m]}
                onChange={(e) => setWeekValues((v) => ({ ...v, [m]: Number(e.target.value) }))}
              />
            </label>
          ))}
        </div>
        <button className="primary" disabled={!weekSalesId || weekSaving} onClick={saveWeekTargets}>
          {weekSaving ? 'Đang lưu…' : 'Lưu mục tiêu tuần'}
        </button>
      </div>
      <Toast message={toast} />
    </>
  );
}

export default function DataEntry() {
  const [tab, setTab] = useState<'daily' | 'targets'>('daily');
  return (
    <div>
      <div className="subtabs">
        <button className={`ghost ${tab === 'daily' ? 'active' : ''}`} onClick={() => setTab('daily')}>
          Nhập kết quả hằng ngày
        </button>
        <button className={`ghost ${tab === 'targets' ? 'active' : ''}`} onClick={() => setTab('targets')}>
          Đặt mục tiêu
        </button>
      </div>
      {tab === 'daily' ? <DailyResultsForm /> : <TargetsForm />}
    </div>
  );
}
