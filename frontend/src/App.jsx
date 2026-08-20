import { useState, useEffect, useCallback } from 'react';
import { fetchMetrics, fetchAnomaly, fetchForecast, fetchScale } from './api/api';
import CPUChart from './components/CPUChart';
import MemoryChart from './components/MemoryChart';
import ForecastChart from './components/ForecastChart';
import AnomalyAlert from './components/AnomalyAlert';
import ScaleStatus from './components/ScaleStatus';
import StatCard from './components/StatCard';

const POLL = 5000;

export default function App() {
  const [metrics, setMetrics]   = useState([]);
  const [anomaly, setAnomaly]   = useState({});
  const [forecast, setForecast] = useState({ forecast: [], trend: 'stable' });
  const [scale, setScale]       = useState({});
  const [lastUpdate, setLastUpdate] = useState('--');
  const [connected, setConnected]   = useState(false);

  const refresh = useCallback(async () => {
    try {
      const [m, a, f, s] = await Promise.all([
        fetchMetrics(), fetchAnomaly(), fetchForecast(), fetchScale()
      ]);
      setMetrics(m.metrics || []);
      setAnomaly(a);
      setForecast(f);
      setScale(s);
      setLastUpdate(new Date().toLocaleTimeString());
      setConnected(true);
    } catch {
      setConnected(false);
    }
  }, []);

  useEffect(() => {
    refresh();
    const id = setInterval(refresh, POLL);
    return () => clearInterval(id);
  }, [refresh]);

  const latest = metrics[metrics.length - 1] || { cpu: 0, memory: 0 };
  const cpuColor = latest.cpu > 80 ? '#ef4444' : latest.cpu > 60 ? '#f59e0b' : '#22c55e';

  return (
    <div style={{ background: '#020617', minHeight: '100vh', color: '#e2e8f0', fontFamily: "'Inter',sans-serif", padding: 20 }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 20, flexWrap: 'wrap', gap: 10 }}>
        <div>
          <div style={{ fontSize: 22, fontWeight: 800, color: '#3b82f6' }}>⚡ IntelliScale</div>
          <div style={{ fontSize: 11, color: '#475569' }}>AI-Powered Cloud Monitoring & Auto-Scaling System</div>
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <span style={{ fontSize: 11, color: '#64748b' }}>Updated: {lastUpdate}</span>
          <span style={{
            background: connected ? '#05280e' : '#1f0000',
            color: connected ? '#22c55e' : '#ef4444',
            border: `1px solid ${connected ? '#22c55e' : '#ef4444'}44`,
            borderRadius: 6, padding: '3px 10px', fontSize: 11, fontWeight: 600
          }}>
            {connected ? '🟢 Connected' : '🔴 Offline'}
          </span>
        </div>
      </div>

      {/* Stat Cards */}
      <div style={{ display: 'flex', gap: 10, marginBottom: 16, flexWrap: 'wrap' }}>
        <StatCard label="CPU Usage"    value={latest.cpu?.toFixed(1)}    unit="%" color={cpuColor} />
        <StatCard label="Memory Usage" value={latest.memory?.toFixed(1)} unit="%" color="#a855f7" />
        <StatCard label="Active Nodes" value={scale.nodes || '--'}        unit=""  color="#3b82f6" />
        <StatCard label="Anomaly"      value={anomaly.anomaly ? 'YES' : 'NO'} unit="" color={anomaly.anomaly ? '#ef4444' : '#22c55e'} />
      </div>

      {/* Charts */}
      <CPUChart data={metrics} />
      <MemoryChart data={metrics} />

      {/* AI Panels */}
      {anomaly.reason && <AnomalyAlert data={anomaly} />}
      {forecast.forecast?.length > 0 && <ForecastChart forecast={forecast.forecast} trend={forecast.trend} />}
      {scale.action !== undefined && <ScaleStatus data={scale} />}

      <div style={{ textAlign: 'center', color: '#1e293b', fontSize: 10, marginTop: 20 }}>
        IntelliScale v1.0 · Polls every 5s · Backend: {process.env.REACT_APP_API_URL}
      </div>
    </div>
  );
}