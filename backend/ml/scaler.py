SCALE_UP_THRESHOLD = 80.0
SCALE_DOWN_THRESHOLD = 30.0

node_count = {"count": 2}

def get_scale_decision(metrics: list[dict], forecast: list) -> dict:
    if not metrics:
        return {"action": "none", "nodes": node_count["count"], "reason": "No data"}

    latest_cpu = metrics[-1]["cpu"]
    max_forecast = max(forecast) if forecast else latest_cpu

    action = "none"
    reason = "CPU within normal range"

    # Reactive scaling
    if latest_cpu > SCALE_UP_THRESHOLD:
        action = "scale_up"
        reason = f"CPU={latest_cpu:.1f}% exceeds {SCALE_UP_THRESHOLD}% threshold"
    elif latest_cpu < SCALE_DOWN_THRESHOLD and node_count["count"] > 2:
        action = "scale_down"
        reason = f"CPU={latest_cpu:.1f}% below {SCALE_DOWN_THRESHOLD}% threshold"

    # Proactive scaling from forecast
    if action == "none" and max_forecast > SCALE_UP_THRESHOLD:
        action = "scale_up_proactive"
        reason = f"Forecast predicts CPU peak at {max_forecast:.1f}%"

    # Apply scaling
    if action in ("scale_up", "scale_up_proactive"):
        node_count["count"] = min(node_count["count"] + 1, 8)
    elif action == "scale_down":
        node_count["count"] = max(node_count["count"] - 1, 1)

    return {
        "action": action,
        "nodes": node_count["count"],
        "latest_cpu": latest_cpu,
        "max_forecast_cpu": max_forecast,
        "reason": reason
    }