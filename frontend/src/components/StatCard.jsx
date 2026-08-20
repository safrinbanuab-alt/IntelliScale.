export default function StatCard({ label, value, unit, color }) {
  return (
    <div style={{
      background: '#0f172a', border: `1px solid ${color}44`,
      borderRadius: 10, padding: '16px 20px', flex: 1, minWidth: 140
    }}>
      <div style={{ color: '#94a3b8', fontSize: 12, marginBottom: 6 }}>{label}</div>
      <div style={{ color, fontSize: 28, fontWeight: 700 }}>
        {value}<span style={{ fontSize: 14, marginLeft: 4 }}>{unit}</span>
      </div>
    </div>
  );
}