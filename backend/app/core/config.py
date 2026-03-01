from functools import lru_cache
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    model_config = SettingsConfigDict(env_file='.env', extra='ignore')

    app_env: str = 'development'
    database_url: str = 'sqlite:///./addressintel.db'
    redis_url: str | None = None
    cache_ttl_seconds: int = 1800
    allow_demo_data: bool = True
    rate_limit: str = '60/minute'
    cors_origins: str = 'http://localhost:3000'

    property_provider: str = 'mock'

    google_geocoding_api_key: str | None = None
    mapbox_api_key: str | None = None
    nominatim_base_url: str = 'https://nominatim.openstreetmap.org'
    realtymole_api_key: str | None = None
    rentcast_api_key: str | None = None
    greatschools_api_key: str | None = None
    fema_api_base: str | None = None


@lru_cache
def get_settings() -> Settings:
    return Settings()
