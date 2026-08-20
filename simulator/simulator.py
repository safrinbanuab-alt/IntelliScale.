import requests
import time
import random
import math
from datetime import datetime

API_URL = "http://localhost:8000/add"
INTERVAL = 5  # seconds

def generate_cpu(t):
    base = 45
    wave = 20 * math.sin(t / 30)
    noise = random.uniform(-8, 8)
    spike = random.choice([0, 0, 0, 0, 0, 30])  # 1-in-6 chance of spike
    return round(min(max(base + wave + noise + spike, 5), 99), 2)

def generate_memory(t):
    base = 55
    wave = 10 * math.sin(t / 60)
    noise = random.uniform(-5, 5)
    return round(min(max(base + wave + noise, 10), 95), 2)

def main():
    print("🚀 Simulator started — sending data every 5 seconds...")
    t = 0
    while True:
        cpu = generate_cpu(t)
        memory = generate_memory(t)
        payload = {
            "cpu": cpu,
            "memory": memory,
            "timestamp": datetime.now().isoformat()
        }
        try:
            resp = requests.post(API_URL, json=payload, timeout=3)
            print(f"[{datetime.now().strftime('%H:%M:%S')}] Sent → CPU: {cpu}% | MEM: {memory}% | Status: {resp.status_code}")
        except requests.exceptions.ConnectionError:
            print("❌ Backend not reachable. Retrying...")
        t += INTERVAL
        time.sleep(INTERVAL)

if __name__ == "__main__":
    main()