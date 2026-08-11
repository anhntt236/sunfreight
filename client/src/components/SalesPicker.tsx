import { useState } from 'react';
import type { Salesperson } from '../types';
import { api } from '../api';

export default function SalesPicker({
  salespeople,
  value,
  onChange,
  onAdded,
  label = 'Sales',
}: {
  salespeople: Salesperson[];
  value: number | null;
  onChange: (id: number) => void;
  onAdded: () => Promise<void>;
  label?: string;
}) {
  const [adding, setAdding] = useState(false);
  const [name, setName] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');

  async function submitAdd() {
    const trimmed = name.trim();
    if (!trimmed) return;
    setBusy(true);
    setError('');
    try {
      const created = await api.addSalesperson(trimmed);
      await onAdded();
      onChange(created.id);
      setName('');
      setAdding(false);
    } catch (e) {
      setError((e as Error).message);
    } finally {
      setBusy(false);
    }
  }

  if (adding) {
    return (
      <label className="field">
        {label}
        <span className="row" style={{ gap: 6 }}>
          <input
            autoFocus
            placeholder="Tên sales mới"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && submitAdd()}
          />
          <button type="button" className="primary" disabled={busy} onClick={submitAdd}>
            Lưu
          </button>
          <button type="button" className="ghost" onClick={() => setAdding(false)}>
            Hủy
          </button>
        </span>
        {error && (
          <span className="status-critical" style={{ fontSize: 12 }}>
            {error}
          </span>
        )}
      </label>
    );
  }

  return (
    <label className="field">
      {label}
      <select
        value={value ?? ''}
        onChange={(e) => {
          if (e.target.value === '__add__') {
            setAdding(true);
          } else {
            onChange(Number(e.target.value));
          }
        }}
      >
        {!value && <option value="">-- Chọn sales --</option>}
        {salespeople.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
        <option value="__add__">+ Thêm sales mới…</option>
      </select>
    </label>
  );
}
