export default function PeriodNav({
  label,
  onPrev,
  onNext,
  onToday,
  todayLabel = 'Hôm nay',
}: {
  label: string;
  onPrev: () => void;
  onNext: () => void;
  onToday?: () => void;
  todayLabel?: string;
}) {
  return (
    <div className="period-nav">
      <button type="button" onClick={onPrev} aria-label="Trước">
        ‹
      </button>
      <span className="period-label">{label}</span>
      <button type="button" onClick={onNext} aria-label="Sau">
        ›
      </button>
      {onToday && (
        <button type="button" className="ghost" onClick={onToday}>
          {todayLabel}
        </button>
      )}
    </div>
  );
}
