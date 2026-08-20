const ACTION_COLOR = {
  scale_up: '#ef4444',
  scale_up_proactive: '#f59e0b',
  scale_down: '#3b82f6',
  none: '#22c55e'
};

const ACTION_ICON = {
  scale_up: '🔼',
  scale_up_proactive: '⚡',
  scale_down: '🔽',
  none: '✅'
};

export default function ScaleStatus({ data }) {
  const { action, nodes, reason, latest_cpu, max_forecast_cpu } = data;
  const color = ACTION_COLOR[action] || '#22c55e';
  return (
    <div style={{ background: '#0f172a', border: `1px solid ${color}44`, borderRadius: 10, padding: 16, marginBottom: 14 }}>
      <h3 style={{ color: '#94a3b8', fontSize: 13, marginBottom: 10 }}>⚖️ Auto-Scaling Engine</h3>
      <div style={{ display: 'flex', gap: 12, alignItems: 'center', flexWrap: 'wrap' }}>
        <div style={{ fontSize: 36 }}>{ACTION_ICON[action] || '✅'}</div>
        <div>
          <div style={{ color, fontWeight: 700, fontSize: 16 }}>
            {action?.replace(/_/g, ' ').toUpperCase() || 'NONE'}
          </div>
          <div style={{ color: '#94a3b8', fontSize: 12, marginTop: 3 }}>{reason}</div>
          <div style={{ color: '#64748b', fontSize: 11, marginTop: 3 }}>
            Active Nodes: {nodes} | CPU Now: {latest_cpu?.toFixed(1)}% | Forecast Peak: {max_forecast_cpu?.toFixed(1)}%
          </div>
        </div>
        <div style={{ marginLeft: 'auto', display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} style={{
              width: 28, height: 28, borderRadius: 6,
              background: i < nodes ? color + '33' : '#1e293b',
              border: `1px solid ${i < nodes ? color : '#334155'}`,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 10, color: i < nodes ? color : '#475569'
            }}>
              {i + 1}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}