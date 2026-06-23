import { PHASE_LABELS, PHASE_COLORS } from '../constants/phases';

export default function TaskHistory({ history }) {
  if (!history?.length) {
    return <p className="empty-state">No history recorded yet.</p>;
  }

  const sorted = [...history].sort(
    (a, b) => new Date(b.timestamp) - new Date(a.timestamp)
  );

  return (
    <div className="history-list">
      {sorted.map((entry, i) => (
        <div key={entry._id || i} className="history-item">
          <div className="history-dot-col">
            <div
              className="history-dot"
              style={{ background: PHASE_COLORS[entry.toPhase] || '#3b82f6' }}
            />
            {i < sorted.length - 1 && <div className="history-line" />}
          </div>
          <div className="history-content">
            <div className="history-phase">
              {entry.fromPhase
                ? `${PHASE_LABELS[entry.fromPhase]} → ${PHASE_LABELS[entry.toPhase]}`
                : `Created in ${PHASE_LABELS[entry.toPhase]}`}
            </div>
            {entry.note && <div className="history-note">{entry.note}</div>}
            <div className="history-meta">
              {entry.changedBy} · {new Date(entry.timestamp).toLocaleString()}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
