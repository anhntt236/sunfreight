import type { PaceStatus } from './statusTypes';

export default function ProgressBar({
  pct,
  status = 'neutral',
  height = 8,
}: {
  pct: number | null;
  status?: PaceStatus;
  height?: number;
}) {
  const clamped = pct == null ? 0 : Math.max(0, Math.min(100, pct));
  return (
    <div className="meter" style={{ height }}>
      <div className={`meter-fill meter-${status}`} style={{ width: `${clamped}%` }} />
    </div>
  );
}
