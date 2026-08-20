from pydantic import BaseModel
from datetime import datetime

class MetricInput(BaseModel):
    cpu: float
    memory: float
    timestamp: str = None

    def model_post_init(self, __context):
        if not self.timestamp:
            self.timestamp = datetime.now().isoformat()