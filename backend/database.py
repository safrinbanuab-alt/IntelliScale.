
from collections import deque
import threading

MAX_SIZE = 200

class MetricStore:
    def __init__(self):
        self.data = deque(maxlen=MAX_SIZE)
        self.lock = threading.Lock()

    def add(self, record: dict):
        with self.lock:
            self.data.append(record)

    def get_all(self):
        with self.lock:
            return list(self.data)

    def get_latest(self, n=50):
        with self.lock:
            return list(self.data)[-n:]

store = MetricStore()
