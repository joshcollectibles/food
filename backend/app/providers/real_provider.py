import httpx

from app.providers.base import PropertyProvider
from app.providers.mock_provider import MockProvider


class RealtyMoleProvider(PropertyProvider):
    def __init__(self, nominatim_base_url: str, api_key: str | None = None):
        self.nominatim_base_url = nominatim_base_url.rstrip('/')
        self.api_key = api_key
        self._mock = MockProvider()
        self.demo_mode = api_key is None

    async def lookup(self, address: str) -> dict:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.get(
                f'{self.nominatim_base_url}/search',
                params={'q': address, 'format': 'jsonv2', 'limit': 1, 'countrycodes': 'us'},
                headers={'User-Agent': 'AddressIntel/1.0'},
            )
            response.raise_for_status()
            rows = response.json()
            if not rows:
                return await self._mock.lookup(address)
            row = rows[0]
            return {
                'place_id': f"osm_{row['place_id']}",
                'input_address': address,
                'normalized_address': row.get('display_name', address),
                'lat': float(row['lat']),
                'lng': float(row['lon']),
                'demo_mode': self.demo_mode,
            }

    async def get_facts(self, place_id: str) -> dict:
        if self.demo_mode:
            return await self._mock.get_facts(place_id)
        # Keep deterministic fallback while wiring commercial APIs.
        return await self._mock.get_facts(place_id)

    async def get_comps(self, lat: float, lng: float, beds: float | None, baths: float | None, sqft: int | None) -> dict:
        if self.demo_mode:
            return await self._mock.get_comps(lat, lng, beds, baths, sqft)
        return await self._mock.get_comps(lat, lng, beds, baths, sqft)

    async def get_rent(self, address: str) -> dict:
        if self.demo_mode:
            return await self._mock.get_rent(address)
        return await self._mock.get_rent(address)

    async def get_neighborhood(self, lat: float, lng: float) -> dict:
        return await self._mock.get_neighborhood(lat, lng)
