import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer } from 'recharts';

export default function CPUChart({ data }) {
  const chartData = data.map(m => ({
    time: new Date(m.timestamp).toLocaleTimeString(),
    cpu: m.cpu
  }));
  return (
    <div style={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: 10, padding: 16, marginBottom: 14 }}>
      <h3 style={{ color: '#94a3b8', fontSize: 13, marginBottom: 10 }}>📈 CPU Usage (Live)</h3>
      <ResponsiveContainer width="100%" height={200}>
        <AreaChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
          <XAxis dataKey="time" tick={{ fontSize: 9, fill: '#475569' }} interval="preserveStartEnd" />
          <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: '#475569' }} />
          <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', fontSize: 11 }} />
          <ReferenceLine y={80} stroke="#ef444488" strokeDasharray="4 4" label={{ value: 'Scale Up', fill: '#ef4444', fontSize: 9 }} />
          <ReferenceLine y={30} stroke="#3b82f688" strokeDasharray="4 4" label={{ value: 'Scale Down', fill: '#3b82f6', fontSize: 9 }} />
          <Area type="monotone" dataKey="cpu" stroke="#3b82f6" fill="#3b82f611" strokeWidth={2} dot={false} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}