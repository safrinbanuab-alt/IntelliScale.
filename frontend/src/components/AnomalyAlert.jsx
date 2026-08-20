export default function AnomalyAlert({ data }) {
  const { anomaly, reason, score, latest_cpu } = data;
  const color = anomaly ? '#ef4444' : '#22c55e';
  const bg = anomaly ? '#1f0000' : '#052e16';
  return (
    <div style={{ background: bg, border: `1px solid ${color}44`, borderRadius: 10, padding: 16, marginBottom: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ fontSize: 24 }}>{anomaly ? '🚨' : '✅'}</div>
        <div>
          <div style={{ color, fontWeight: 700, fontSize: 14 }}>
            {anomaly ? 'ANOMALY DETECTED' : 'SYSTEM NORMAL'}
          </div>
          <div style={{ color: '#94a3b8', fontSize: 12, marginTop: 2 }}>{reason}</div>
          <div style={{ color: '#64748b', fontSize: 11, marginTop: 2 }}>
            CPU: {latest_cpu?.toFixed(1)}% | Score: {score}
          </div>
        </div>
      </div>
    </div>
  );
}