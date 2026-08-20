from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from datetime import datetime

from database import store
from models import MetricInput
from ml.anomaly import detect_anomaly
from ml.forecast import simple_forecast
from ml.scaler import get_scale_decision

app = FastAPI(title="IntelliScale API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return {"message": "IntelliScale API running", "status": "ok"}

@app.post("/add")
def add_metric(metric: MetricInput):
    record = {
        "cpu": metric.cpu,
        "memory": metric.memory,
        "timestamp": metric.timestamp or datetime.now().isoformat()
    }
    store.add(record)
    return {"status": "ok", "received": record}

@app.get("/metrics")
def get_metrics():
    data = store.get_latest(50)
    return {"count": len(data), "metrics": data}

@app.get("/anomaly")
def get_anomaly():
    data = store.get_all()
    return detect_anomaly(data)

@app.get("/forecast")
def get_forecast():
    data = store.get_all()
    return simple_forecast(data)

@app.get("/scale")
def get_scale():
    data = store.get_all()
    forecast_data = simple_forecast(data)
    fc_values = forecast_data.get("forecast", [])
    return get_scale_decision(data, fc_values)