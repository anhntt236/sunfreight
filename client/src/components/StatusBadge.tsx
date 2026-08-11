import type { PaceStatus } from './statusTypes';

const ICON: Record<PaceStatus, string> = {
  good: '✓',
  warning: '!',
  critical: '✕',
  neutral: '–',
};

export default function StatusBadge({ status, text }: { status: PaceStatus; text: string }) {
  return (
    <span className={`badge badge-${status}`}>
      <span aria-hidden="true">{ICON[status]}</span> {text}
    </span>
  );
}
