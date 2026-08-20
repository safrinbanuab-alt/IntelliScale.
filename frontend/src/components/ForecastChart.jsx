import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';

export default function ForecastChart({ forecast, trend }) {
  const data = forecast.map((v, i) => ({ step: `+${(i + 1) * 5}s`, cpu: v }));
  const trendColor = trend === 'increasing' ? '#ef4444' : trend === 'decreasing' ? '#22c55e' : '#f59e0b';
  return (
    <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, padding: 16, marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <h3 style={{ color: '#94a3b8', fontSize: 13 }}>🔮 CPU Forecast (Next 30s)</h3>
        <span style={{ background: trendColor + '22', color: trendColor, border: `1px solid ${trendColor}55`, borderRadius: 5, padding: '2px 8px', fontSize: 11 }}>
          Trend: {trend || 'stable'}
        </span>
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="step" tick={{ fontSize: 9, fill: '#475569' }} />
          <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#475569' }} />
          <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', fontSize: 11 }} />
          <ReferenceLine y={80} stroke="#ef444466" strokeDasharray="4 4" />
          <Line type="monotone" dataKey="cpu" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 4, fill: '#f59e0b' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}