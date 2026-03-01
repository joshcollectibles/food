import json
import time
from typing import Any

import redis


class TTLCache:
    def __init__(self, ttl_seconds: int, redis_url: str | None = None):
        self.ttl = ttl_seconds
        self.memory_store: dict[str, tuple[float, Any]] = {}
        self.redis_client = None
        if redis_url:
            try:
                self.redis_client = redis.Redis.from_url(redis_url, decode_responses=True)
                self.redis_client.ping()
            except Exception:
                self.redis_client = None

    def get(self, key: str):
        if self.redis_client:
            data = self.redis_client.get(key)
            return json.loads(data) if data else None
        row = self.memory_store.get(key)
        if not row:
            return None
        expires_at, payload = row
        if expires_at < time.time():
            self.memory_store.pop(key, None)
            return None
        return payload

    def set(self, key: str, value: Any):
        if self.redis_client:
            self.redis_client.setex(key, self.ttl, json.dumps(value))
            return
        self.memory_store[key] = (time.time() + self.ttl, value)
