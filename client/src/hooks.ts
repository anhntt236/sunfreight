import { useCallback, useEffect, useState } from 'react';
import { api } from './api';
import type { Salesperson } from './types';

export function useSalespeople() {
  const [salespeople, setSalespeople] = useState<Salesperson[]>([]);
  const [loading, setLoading] = useState(true);

  const reload = useCallback(async () => {
    setLoading(true);
    try {
      const rows = await api.salespeople();
      setSalespeople(rows.filter((s) => s.active));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    reload();
  }, [reload]);

  return { salespeople, loading, reload };
}
