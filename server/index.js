const path = require('path');
const express = require('express');
const cors = require('cors');
const db = require('./db');
const { dayjs, weekKeyOf, weekRange, currentWeekKey, monthRange, currentMonthKey } = require('./dateUtils');

const app = express();
app.use(cors());
app.use(express.json());

const METRICS = ['calls', 'leads', 'meetings', 'new_customers', 'bookings', 'revenue'];

// ---------- Salespeople ----------
app.get('/api/salespeople', (req, res) => {
  const rows = db.prepare('SELECT id, name, active FROM salespeople ORDER BY name').all();
  res.json(rows);
});

app.post('/api/salespeople', (req, res) => {
  const name = (req.body.name || '').trim();
  if (!name) return res.status(400).json({ error: 'Tên không được để trống' });
  try {
    const info = db.prepare('INSERT INTO salespeople (name) VALUES (?)').run(name);
    res.json({ id: info.lastInsertRowid, name, active: 1 });
  } catch (e) {
    if (String(e.message).includes('UNIQUE')) {
      return res.status(409).json({ error: 'Tên này đã tồn tại' });
    }
    res.status(500).json({ error: e.message });
  }
});

app.patch('/api/salespeople/:id', (req, res) => {
  const { active } = req.body;
  db.prepare('UPDATE salespeople SET active = ? WHERE id = ?').run(active ? 1 : 0, req.params.id);
  res.json({ ok: true });
});

// ---------- Company target ----------
app.get('/api/company-target', (req, res) => {
  const month = req.query.month || currentMonthKey();
  const row = db.prepare('SELECT * FROM company_targets WHERE month = ?').get(month);
  res.json({ month, revenue_target: row ? row.revenue_target : 0 });
});

app.put('/api/company-target', (req, res) => {
  const { month, revenue_target } = req.body;
  if (!month) return res.status(400).json({ error: 'Thiếu tháng' });
  db.prepare(
    `INSERT INTO company_targets (month, revenue_target) VALUES (?, ?)
     ON CONFLICT(month) DO UPDATE SET revenue_target = excluded.revenue_target`
  ).run(month, Number(revenue_target) || 0);
  res.json({ ok: true });
});

// ---------- Personal monthly revenue targets ----------
app.get('/api/personal-targets', (req, res) => {
  const month = req.query.month || currentMonthKey();
  const rows = db
    .prepare(
      `SELECT s.id as sales_id, s.name, COALESCE(pt.revenue_target, 0) as revenue_target
       FROM salespeople s LEFT JOIN personal_targets pt ON pt.sales_id = s.id AND pt.month = ?
       WHERE s.active = 1 ORDER BY s.name`
    )
    .all(month);
  res.json({ month, targets: rows });
});

app.put('/api/personal-targets', (req, res) => {
  const { sales_id, month, revenue_target } = req.body;
  if (!sales_id || !month) return res.status(400).json({ error: 'Thiếu dữ liệu' });
  db.prepare(
    `INSERT INTO personal_targets (sales_id, month, revenue_target) VALUES (?, ?, ?)
     ON CONFLICT(sales_id, month) DO UPDATE SET revenue_target = excluded.revenue_target`
  ).run(sales_id, month, Number(revenue_target) || 0);
  res.json({ ok: true });
});

// ---------- Weekly productivity targets ----------
app.get('/api/weekly-targets', (req, res) => {
  const week = req.query.week || currentWeekKey();
  const rows = db
    .prepare(
      `SELECT s.id as sales_id, s.name,
        COALESCE(wt.calls,0) as calls, COALESCE(wt.leads,0) as leads,
        COALESCE(wt.meetings,0) as meetings, COALESCE(wt.new_customers,0) as new_customers,
        COALESCE(wt.bookings,0) as bookings, COALESCE(wt.revenue,0) as revenue
       FROM salespeople s LEFT JOIN weekly_targets wt ON wt.sales_id = s.id AND wt.week = ?
       WHERE s.active = 1 ORDER BY s.name`
    )
    .all(week);
  res.json({ week, targets: rows });
});

app.put('/api/weekly-targets', (req, res) => {
  const { sales_id, week } = req.body;
  if (!sales_id || !week) return res.status(400).json({ error: 'Thiếu dữ liệu' });
  const vals = METRICS.map((m) => Number(req.body[m]) || 0);
  db.prepare(
    `INSERT INTO weekly_targets (sales_id, week, calls, leads, meetings, new_customers, bookings, revenue)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(sales_id, week) DO UPDATE SET
       calls=excluded.calls, leads=excluded.leads, meetings=excluded.meetings,
       new_customers=excluded.new_customers, bookings=excluded.bookings, revenue=excluded.revenue`
  ).run(sales_id, week, ...vals);
  res.json({ ok: true });
});

// ---------- Daily results ----------
app.get('/api/daily-results', (req, res) => {
  const { sales_id, from, to } = req.query;
  let sql = 'SELECT * FROM daily_results WHERE 1=1';
  const params = [];
  if (sales_id) {
    sql += ' AND sales_id = ?';
    params.push(sales_id);
  }
  if (from) {
    sql += ' AND date >= ?';
    params.push(from);
  }
  if (to) {
    sql += ' AND date <= ?';
    params.push(to);
  }
  sql += ' ORDER BY date';
  res.json(db.prepare(sql).all(...params));
});

app.put('/api/daily-results', (req, res) => {
  const { sales_id, date } = req.body;
  if (!sales_id || !date) return res.status(400).json({ error: 'Thiếu dữ liệu' });
  const vals = METRICS.map((m) => Number(req.body[m]) || 0);
  db.prepare(
    `INSERT INTO daily_results (sales_id, date, calls, leads, meetings, new_customers, bookings, revenue)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)
     ON CONFLICT(sales_id, date) DO UPDATE SET
       calls=excluded.calls, leads=excluded.leads, meetings=excluded.meetings,
       new_customers=excluded.new_customers, bookings=excluded.bookings, revenue=excluded.revenue`
  ).run(sales_id, date, ...vals);
  res.json({ ok: true });
});

// ---------- Overview (company + per-sales revenue performance for a month) ----------
app.get('/api/overview', (req, res) => {
  const month = req.query.month || currentMonthKey();
  const { start, end, daysInMonth } = monthRange(month);
  const today = dayjs();
  const isCurrentMonth = today.format('YYYY-MM') === month;
  const daysElapsed = isCurrentMonth
    ? today.date()
    : today.isAfter(dayjs(end))
    ? daysInMonth
    : 0;

  const companyTargetRow = db.prepare('SELECT revenue_target FROM company_targets WHERE month = ?').get(month);
  const companyTarget = companyTargetRow ? companyTargetRow.revenue_target : 0;

  const companyActualRow = db
    .prepare('SELECT COALESCE(SUM(revenue),0) as total FROM daily_results WHERE date >= ? AND date <= ?')
    .get(start, end);
  const companyActual = companyActualRow.total;

  const perSales = db
    .prepare(
      `SELECT s.id as sales_id, s.name,
        COALESCE(pt.revenue_target,0) as target,
        COALESCE((SELECT SUM(dr.revenue) FROM daily_results dr WHERE dr.sales_id = s.id AND dr.date >= ? AND dr.date <= ?), 0) as actual
       FROM salespeople s
       LEFT JOIN personal_targets pt ON pt.sales_id = s.id AND pt.month = ?
       WHERE s.active = 1
       ORDER BY actual DESC`
    )
    .all(start, end, month)
    .map((r) => ({ ...r, pct: r.target > 0 ? (r.actual / r.target) * 100 : null }));

  const personalTargetSum = perSales.reduce((a, r) => a + r.target, 0);

  res.json({
    month,
    daysInMonth,
    daysElapsed,
    company: {
      target: companyTarget,
      actual: companyActual,
      pct: companyTarget > 0 ? (companyActual / companyTarget) * 100 : null,
      projected: daysElapsed > 0 ? (companyActual / daysElapsed) * daysInMonth : null,
      personalTargetSum,
    },
    perSales,
  });
});

// ---------- Weekly productivity board ----------
app.get('/api/weekly-board', (req, res) => {
  const week = req.query.week || currentWeekKey();
  const { start, end } = weekRange(week);

  const rows = db
    .prepare(
      `SELECT s.id as sales_id, s.name,
        COALESCE(wt.calls,0) as t_calls, COALESCE(wt.leads,0) as t_leads,
        COALESCE(wt.meetings,0) as t_meetings, COALESCE(wt.new_customers,0) as t_new_customers,
        COALESCE(wt.bookings,0) as t_bookings, COALESCE(wt.revenue,0) as t_revenue,
        COALESCE((SELECT SUM(calls) FROM daily_results dr WHERE dr.sales_id = s.id AND dr.date >= ? AND dr.date <= ?),0) as a_calls,
        COALESCE((SELECT SUM(leads) FROM daily_results dr WHERE dr.sales_id = s.id AND dr.date >= ? AND dr.date <= ?),0) as a_leads,
        COALESCE((SELECT SUM(meetings) FROM daily_results dr WHERE dr.sales_id = s.id AND dr.date >= ? AND dr.date <= ?),0) as a_meetings,
        COALESCE((SELECT SUM(new_customers) FROM daily_results dr WHERE dr.sales_id = s.id AND dr.date >= ? AND dr.date <= ?),0) as a_new_customers,
        COALESCE((SELECT SUM(bookings) FROM daily_results dr WHERE dr.sales_id = s.id AND dr.date >= ? AND dr.date <= ?),0) as a_bookings,
        COALESCE((SELECT SUM(revenue) FROM daily_results dr WHERE dr.sales_id = s.id AND dr.date >= ? AND dr.date <= ?),0) as a_revenue
       FROM salespeople s
       LEFT JOIN weekly_targets wt ON wt.sales_id = s.id AND wt.week = ?
       WHERE s.active = 1 ORDER BY s.name`
    )
    .all(start, end, start, end, start, end, start, end, start, end, start, end, week);

  const board = rows.map((r) => {
    const metrics = {};
    for (const m of METRICS) {
      const target = r[`t_${m}`];
      const actual = r[`a_${m}`];
      metrics[m] = { target, actual, pct: target > 0 ? (actual / target) * 100 : null };
    }
    return { sales_id: r.sales_id, name: r.name, metrics };
  });

  res.json({ week, start, end, board });
});

// ---------- Per-sales detail ----------
app.get('/api/sales/:id/detail', (req, res) => {
  const salesId = req.params.id;
  const month = req.query.month || currentMonthKey();
  const { start, end } = monthRange(month);

  const person = db.prepare('SELECT id, name, active FROM salespeople WHERE id = ?').get(salesId);
  if (!person) return res.status(404).json({ error: 'Không tìm thấy sales' });

  const daily = db
    .prepare('SELECT * FROM daily_results WHERE sales_id = ? AND date >= ? AND date <= ? ORDER BY date')
    .all(salesId, start, end);

  const weeksInMonth = [...new Set(daily.map((d) => weekKeyOf(d.date)))];
  const allTouchedWeeks = new Set(weeksInMonth);
  // also include current week even if no entries yet, for convenience
  const nowWeek = currentWeekKey();
  if (dayjs().format('YYYY-MM') === month) allTouchedWeeks.add(nowWeek);

  const weekly = [...allTouchedWeeks].sort().map((week) => {
    const { start: ws, end: we } = weekRange(week);
    const wt = db.prepare('SELECT * FROM weekly_targets WHERE sales_id = ? AND week = ?').get(salesId, week);
    const entries = daily.filter((d) => d.date >= ws && d.date <= we);
    const metrics = {};
    for (const m of METRICS) {
      const target = wt ? wt[m] : 0;
      const actual = entries.reduce((a, e) => a + e[m], 0);
      metrics[m] = { target, actual, pct: target > 0 ? (actual / target) * 100 : null };
    }
    return { week, start: ws, end: we, metrics };
  });

  const personalTargetRow = db.prepare('SELECT revenue_target FROM personal_targets WHERE sales_id = ? AND month = ?').get(salesId, month);
  const revenueTarget = personalTargetRow ? personalTargetRow.revenue_target : 0;
  const revenueActual = daily.reduce((a, d) => a + d.revenue, 0);

  res.json({
    person,
    month,
    revenueTarget,
    revenueActual,
    daily,
    weekly,
  });
});

// ---------- Static frontend ----------
const clientDist = path.join(__dirname, '..', 'client', 'dist');
app.use(express.static(clientDist));
app.get(/^(?!\/api\/).*/, (req, res) => {
  res.sendFile(path.join(clientDist, 'index.html'));
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`Sunfreight dashboard server running on port ${PORT}`));
