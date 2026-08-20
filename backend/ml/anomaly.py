import numpy as np
from sklearn.ensemble import IsolationForest

def detect_anomaly(metrics: list[dict]) -> dict:
    if len(metrics) < 10:
        return {"anomaly": False, "reason": "Not enough data", "score": None}

    cpu_vals = np.array([m["cpu"] for m in metrics]).reshape(-1, 1)
    model = IsolationForest(contamination=0.1, random_state=42)
    model.fit(cpu_vals)

    latest = cpu_vals[-1].reshape(1, -1)
    score = model.score_samples(latest)[0]
    prediction = model.predict(latest)[0]

    is_anomaly = prediction == -1
    return {
        "anomaly": bool(is_anomaly),
        "score": round(float(score), 4),
        "latest_cpu": float(cpu_vals[-1][0]),
        "reason": "CPU anomaly detected by Isolation Forest" if is_anomaly else "Normal behavior"
    }