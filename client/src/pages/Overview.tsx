import { useEffect, useState } from 'react';
import { api } from '../api';
import type { OverviewResponse } from '../types';
import StatTile from '../components/StatTile';
import ProgressBar from '../components/ProgressBar';
import StatusBadge from '../components/StatusBadge';
import PeriodNav from '../components/PeriodNav';
import { addMonths, currentMonthKey, fmtMoney, fmtPct, monthLabel, paceStatus } from '../utils';

export default function Overview() {
  const [month, setMonth] = useState(currentMonthKey());
  const [data, setData] = useState<OverviewResponse | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    api
      .overview(month)
      .then((d) => !cancelled && setData(d))
      .finally(() => !cancelled && setLoading(false));
    return () => {
      cancelled = true;
    };
  }, [month]);

  if (loading && !data) return <div className="empty-state">Đang tải…</div>;
  if (!data) return null;

  const elapsedRatio = data.daysInMonth > 0 ? data.daysElapsed / data.daysInMonth : 0;
  const companyStatus = paceStatus(data.company.pct, elapsedRatio);
  const daysLeft = Math.max(data.daysInMonth - data.daysElapsed, 0);

  return (
    <div>
      <div className="row" style={{ justifyContent: 'space-between', marginBottom: 16 }}>
        <h2 style={{ margin: 0, fontSize: 16 }}>Tổng quan mục tiêu doanh thu</h2>
        <PeriodNav
          label={monthLabel(month)}
          onPrev={() => setMonth(addMonths(month, -1))}
          onNext={() => setMonth(addMonths(month, 1))}
          onToday={() => setMonth(currentMonthKey())}
        />
      </div>

      <div className="stat-grid">
        <StatTile label="Mục tiêu công ty" value={`${fmtMoney(data.company.target)} đ`} />
        <StatTile
          label="Doanh thu thực tế"
          value={`${fmtMoney(data.company.actual)} đ`}
          status={companyStatus}
          sub={`${fmtPct(data.company.pct)} mục tiêu`}
        />
        <StatTile
          label="Dự phóng cuối tháng"
          value={data.company.projected != null ? `${fmtMoney(data.company.projected)} đ` : '—'}
          sub={
            data.company.target > 0 && data.company.projected != null
              ? `${fmtPct((data.company.projected / data.company.target) * 100)} mục tiêu`
              : undefined
          }
        />
        <StatTile
          label="Thời gian còn lại"
          value={`${daysLeft} ngày`}
          sub={`Đã qua ${data.daysElapsed}/${data.daysInMonth} ngày`}
        />
      </div>

      <div className="card">
        <div className="card-title">Tiến độ mục tiêu tổng công ty</div>
        <div className="card-desc">
          {fmtMoney(data.company.actual)} / {fmtMoney(data.company.target)} đ — mốc kỳ vọng theo tiến độ thời gian:{' '}
          {fmtPct(elapsedRatio * 100)}
        </div>
        <ProgressBar pct={data.company.pct} status={companyStatus} height={12} />
        <div className="row" style={{ justifyContent: 'space-between', marginTop: 8 }}>
          <StatusBadge status={companyStatus} text={fmtPct(data.company.pct)} />
          <span style={{ fontSize: 12, color: 'var(--text-muted)' }}>
            Tổng mục tiêu cá nhân đã đặt: {fmtMoney(data.company.personalTargetSum)} đ
            {data.company.target > 0 &&
              data.company.personalTargetSum < data.company.target &&
              ` (thiếu ${fmtMoney(data.company.target - data.company.personalTargetSum)} đ so với mục tiêu công ty)`}
          </span>
        </div>
      </div>

      <div className="card">
        <div className="card-title">Tiến độ theo từng sales</div>
        <div className="card-desc">Xếp hạng theo doanh thu thực tế trong {monthLabel(month).toLowerCase()}</div>
        {data.perSales.length === 0 ? (
          <div className="empty-state">Chưa có sales nào. Vào tab "Nhập liệu" để thêm.</div>
        ) : (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Sales</th>
                  <th>Mục tiêu</th>
                  <th>Thực tế</th>
                  <th style={{ minWidth: 160 }}>Tiến độ</th>
                  <th>%</th>
                </tr>
              </thead>
              <tbody>
                {data.perSales.map((r) => {
                  const st = paceStatus(r.pct, elapsedRatio);
                  return (
                    <tr key={r.sales_id}>
                      <td className="name-cell">{r.name}</td>
                      <td>{fmtMoney(r.target)} đ</td>
                      <td>{fmtMoney(r.actual)} đ</td>
                      <td>
                        <ProgressBar pct={r.pct} status={st} />
                      </td>
                      <td>
                        <StatusBadge status={st} text={fmtPct(r.pct)} />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
