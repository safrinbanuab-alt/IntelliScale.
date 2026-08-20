import axios from 'axios';

const BASE = process.env.REACT_APP_API_URL || 'http://localhost:8000';

export const fetchMetrics  = () => axios.get(`${BASE}/metrics`).then(r => r.data);
export const fetchAnomaly  = () => axios.get(`${BASE}/anomaly`).then(r => r.data);
export const fetchForecast = () => axios.get(`${BASE}/forecast`).then(r => r.data);
export const fetchScale    = () => axios.get(`${BASE}/scale`).then(r => r.data);