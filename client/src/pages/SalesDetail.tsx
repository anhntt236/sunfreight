import { useEffect, useState } from 'react';
import { useSalespeople } from '../hooks';
import { api } from '../api';
import SalesPicker from '../components/SalesPicker';
import PeriodNav from '../components/PeriodNav';
import ProgressBar from '../components/ProgressBar';
import StatTile from '../components/StatTile';
import { METRICS, METRIC_SHORT, type SalesDetailResponse } from '../types';
import { addMonths, currentMonthKey, fmtMoney, monthLabel, paceStatus, weekElapsedRatio } from '../utils';

export default function SalesDetail() {
  const { salespeople, reload } = useSalespeople();
  const [salesId, setSalesId] = useState<number | null>(null);
  const [month, setMonth] = useState(currentMonthKey());
  const [data, setData] = useState<SalesDetailResponse | null>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (salespeople.length && !salesId) setSalesId(salespeople[0].id);
  }, [salespeople, salesId]);

  useEffect(() => {
    if (!salesId) return;
    let cancelled = false;
    setLoading(true);
    api
      .salesDetail(salesId, month)
      .then((d) => !cancelled && setData(d))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [salesId, month]);

  const elapsedRatio = (() => {
    const now = new Date();
    const [y, m] = month.split('-').map(Number);
    if (now.getFullYear() === y && now.getMonth() + 1 === m) {
      const daysInMonth = new Date(y, m, 0).getDate();
      return now.getDate() / daysInMonth;
    }
    const target = new Date(y, m - 1, 1);
    return target < new Date(now.getFullYear(), now.getMonth(), 1) ? 1 : 0;
  })();

  return (
    <div>
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 16, flexWrap: 'wrap' }}>
        <h2 style={{ margin: 0, fontSize: 16 }}>Chi tiết theo sales</h2>
        <PeriodNav
          label={monthLabel(month)}
          onPrev={() => setMonth(addMonths(month, -1))}
          onNext={() => setMonth(addMonths(month, 1))}
          onToday={() => setMonth(currentMonthKey())}
        />
      </div>

      <div className="card">
        <div className="form-grid" style={{ maxWidth: 280 }}>
          <SalesPicker salespeople={salespeople} value={salesId} onChange={setSalesId} onAdded={reload} label="Chọn sales" />
        </div>
      </div>

      {loading || !data ? (
        <div className="empty-state">{salesId ? 'Đang tải…' : 'Chưa có sales nào.'}</div>
      ) : (
        <>
          <div className="stat-grid">
            <StatTile label="Mục tiêu doanh thu tháng" value={`${fmtMoney(data.revenueTarget)} đ`} />
            <StatTile
              label="Doanh thu thực tế"
              value={`${fmtMoney(data.revenueActual)} đ`}
              status={paceStatus(
                data.revenueTarget > 0 ? (data.revenueActual / data.revenueTarget) * 100 : null,
                elapsedRatio
              )}
            />
            <StatTile label="Số ngày có nhập kết quả" value={String(data.daily.length)} />
          </div>

          <div className="card">
            <div className="card-title">Tiến độ theo tuần trong tháng</div>
            {data.weekly.length === 0 ? (
              <div className="empty-state">Chưa có mục tiêu/kết quả tuần nào trong tháng này.</div>
            ) : (
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Tuần</th>
                      {METRICS.map((m) => (
                        <th key={m} className="metric-cell">
                          {METRIC_SHORT[m]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.weekly.map((w) => (
                      <tr key={w.week}>
                        <td className="name-cell">
                          {w.start.slice(8, 10)}/{w.start.slice(5, 7)} - {w.end.slice(8, 10)}/{w.end.slice(5, 7)}
                        </td>
                        {METRICS.map((m) => {
                          const mv = w.metrics[m];
                          const st = paceStatus(mv.pct, weekElapsedRatio(w.week));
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
                  </tbody>
                </table>
              </div>
            )}
          </div>

          <div className="card">
            <div className="card-title">Nhật ký kết quả hằng ngày</div>
            {data.daily.length === 0 ? (
              <div className="empty-state">Chưa có dữ liệu trong tháng này.</div>
            ) : (
              <div className="table-scroll">
                <table>
                  <thead>
                    <tr>
                      <th>Ngày</th>
                      {METRICS.map((m) => (
                        <th key={m}>{METRIC_SHORT[m]}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {data.daily
                      .slice()
                      .reverse()
                      .map((d) => (
                        <tr key={d.date}>
                          <td className="name-cell">{d.date}</td>
                          {METRICS.map((m) => (
                            <td key={m}>{m === 'revenue' ? fmtMoney(d[m]) : d[m]}</td>
                          ))}
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
