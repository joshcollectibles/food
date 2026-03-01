from app.core.config import get_settings
from app.providers.base import PropertyProvider
from app.providers.mock_provider import MockProvider
from app.providers.real_provider import RealtyMoleProvider


def get_provider() -> PropertyProvider:
    settings = get_settings()
    if settings.property_provider == 'realtymole':
        return RealtyMoleProvider(settings.nominatim_base_url, settings.realtymole_api_key)
    return MockProvider()
