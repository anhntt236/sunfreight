import { useState } from 'react';
import Overview from './pages/Overview';
import WeeklyBoard from './pages/WeeklyBoard';
import DataEntry from './pages/DataEntry';
import SalesDetail from './pages/SalesDetail';

type TabKey = 'overview' | 'weekly' | 'entry' | 'sales';

const TABS: { key: TabKey; label: string }[] = [
  { key: 'overview', label: 'Tổng quan' },
  { key: 'weekly', label: 'Bảng tuần' },
  { key: 'entry', label: 'Nhập liệu' },
  { key: 'sales', label: 'Theo từng sales' },
];

export default function App() {
  const [tab, setTab] = useState<TabKey>('overview');

  return (
    <div className="app-shell">
      <header className="app-header">
        <div>
          <h1 className="app-title">Sunfreight · Sales Revenue Dashboard</h1>
          <p className="app-subtitle">Theo dõi tiến độ mục tiêu doanh thu (performance) &amp; hoạt động (productivity)</p>
        </div>
      </header>

      <nav className="tabs">
        {TABS.map((t) => (
          <button key={t.key} className={tab === t.key ? 'active' : ''} onClick={() => setTab(t.key)}>
            {t.label}
          </button>
        ))}
      </nav>

      {tab === 'overview' && <Overview />}
      {tab === 'weekly' && <WeeklyBoard />}
      {tab === 'entry' && <DataEntry />}
      {tab === 'sales' && <SalesDetail />}
    </div>
  );
}
