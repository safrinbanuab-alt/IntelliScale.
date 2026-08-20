import numpy as np

def simple_forecast(metrics: list[dict], steps: int = 6) -> dict:
    if len(metrics) < 6:
        return {"forecast": [], "reason": "Not enough data"}

    cpu_vals = [m["cpu"] for m in metrics[-12:]]
    n = len(cpu_vals)

    # Linear regression trend
    x = np.arange(n)
    coeffs = np.polyfit(x, cpu_vals, 1)
    trend = coeffs[0]

    last_val = cpu_vals[-1]
    forecast = []
    for i in range(1, steps + 1):
        predicted = last_val + trend * i + np.random.normal(0, 1.5)
        predicted = float(np.clip(predicted, 0, 100))
        forecast.append(round(predicted, 2))

    return {
        "forecast": forecast,
        "trend": "increasing" if trend > 0.5 else "decreasing" if trend < -0.5 else "stable",
        "steps": steps
    }