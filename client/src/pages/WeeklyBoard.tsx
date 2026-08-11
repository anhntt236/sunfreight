import { useEffect, useState } from 'react';
import { api } from '../api';
import type { WeeklyBoardResponse } from '../types';
import { METRICS, METRIC_SHORT, type MetricKey } from '../types';
import ProgressBar from '../components/ProgressBar';
import PeriodNav from '../components/PeriodNav';
import { addWeeks, currentWeekKey, fmtMoney, fmtPct, paceStatus, weekElapsedRatio, weekLabel } from '../utils';

export default function WeeklyBoard() {
  const [week, setWeek] = useState(currentWeekKey());
  const [data, setData] = useState<WeeklyBoardResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .weeklyBoard(week)
      .then((d) => !cancelled && setData(d))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [week]);

  const elapsedRatio = weekElapsedRatio(week);

  const totals: Record<MetricKey, { target: number; actual: number }> = METRICS.reduce(
    (acc, m) => ({ ...acc, [m]: { target: 0, actual: 0 } }),
    {} as Record<MetricKey, { target: number; actual: number }>
  );
  data?.board.forEach((row) => {
    METRICS.forEach((m) => {
      totals[m].target += row.metrics[m].target;
      totals[m].actual += row.metrics[m].actual;
    });
  });

  return (
    <div>
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 16 }}>Mục tiêu &amp; kết quả hằng tuần (Productivity)</h2>
        <PeriodNav
          label={weekLabel(week)}
          onPrev={() => setWeek(addWeeks(week, -1))}
          onNext={() => setWeek(addWeeks(week, 1))}
          onToday={() => setWeek(currentWeekKey())}
        />
      </div>

      <div className="card">
        <div className="card-title">Bảng theo dõi cả đội</div>
        <div className="card-desc">
          Tiến độ tuần được tính theo tổng kết quả nhập hằng ngày. Mốc kỳ vọng theo thời gian đã qua trong tuần:{' '}
          {fmtPct(elapsedRatio * 100)}
        </div>
        {loading && !data ? (
          <div className="empty-state">Đang tải…</div>
        ) : !data || data.board.length === 0 ? (
          <div className="empty-state">Chưa có sales nào. Vào tab "Nhập liệu" để thêm.</div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Sales</th>
                  {METRICS.map((m) => (
                    <th key={m} className="metric-cell">
                      {METRIC_SHORT[m]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.board.map((row) => (
                  <tr key={row.sales_id}>
                    <td className="name-cell">{row.name}</td>
                    {METRICS.map((m) => {
                      const mv = row.metrics[m];
                      const st = paceStatus(mv.pct, elapsedRatio);
                      return (
                        <td key={m} className="metric-cell">
                          <div className="num-line">
                            <b>{m === 'revenue' ? fmtMoney(mv.actual) : mv.actual}</b>
                            <span>/ {m === 'revenue' ? fmtMoney(mv.target) : mv.target}</span>
                          </div>
                          <ProgressBar pct={mv.pct} status={st} height={6} />
                        </td>
                      );
                    })}
                  </tr>
                ))}
                <tr className="total-row">
                  <td className="name-cell">Tổng cả đội</td>
                  {METRICS.map((m) => {
                    const t = totals[m];
                    const pct = t.target > 0 ? (t.actual / t.target) * 100 : null;
                    const st = paceStatus(pct, elapsedRatio);
                    return (
                      <td key={m} className="metric-cell">
                        <div className="num-line">
                          <b>{m === 'revenue' ? fmtMoney(t.actual) : t.actual}</b>
                          <span>/ {m === 'revenue' ? fmtMoney(t.target) : t.target}</span>
                        </div>
                        <ProgressBar pct={pct} status={st} height={6} />
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
