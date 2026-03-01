import hashlib

from app.providers.base import PropertyProvider


class MockProvider(PropertyProvider):
    demo_mode = True

    def _seed(self, value: str) -> int:
        return int(hashlib.sha256(value.encode()).hexdigest()[:8], 16)

    async def lookup(self, address: str) -> dict:
        seed = self._seed(address)
        lat = 25 + (seed % 2400) / 100
        lng = -124 + (seed % 5800) / 100
        normalized = address.title().replace('  ', ' ')
        return {
            'place_id': f'mock_{seed}',
            'input_address': address,
            'normalized_address': normalized,
            'lat': round(lat, 6),
            'lng': round(lng, 6),
            'demo_mode': True,
        }

    async def get_facts(self, place_id: str) -> dict:
        seed = self._seed(place_id)
        sqft = 1200 + seed % 2600
        est = sqft * (180 + seed % 160)
        return {
            'place_id': place_id,
            'beds': 2 + (seed % 3),
            'baths': 1.5 + (seed % 3) * 0.5,
            'sqft': sqft,
            'lot_size': 4000 + (seed % 6000),
            'year_built': 1950 + (seed % 70),
            'property_type': 'Single Family',
            'stories': 1 + (seed % 2),
            'hoa_monthly': 50 + (seed % 250),
            'last_sale_date': '2019-06-15',
            'last_sale_price': est * 0.72,
            'zoning': 'R-1',
            'estimated_value': float(est),
            'confidence_score': round(0.62 + (seed % 30) / 100, 2),
            'taxes_annual': est * 0.012,
            'days_on_market': 18 + seed % 40,
            'price_per_sqft': round(est / sqft, 2),
            'demo_mode': True,
        }

    async def get_comps(self, lat: float, lng: float, beds: float | None, baths: float | None, sqft: int | None) -> dict:
        seed = self._seed(f'{lat}{lng}{beds}{baths}{sqft}')
        base_sqft = sqft or 1800
        comps = []
        for i in range(1, 9):
            comp_sqft = int(base_sqft * (0.85 + (i * 0.05)))
            ppsf = 190 + ((seed + i * 17) % 120)
            sold = comp_sqft * ppsf
            comps.append(
                {
                    'address': f'{100 + i} Demo St',
                    'distance_miles': round(0.2 + i * 0.22, 2),
                    'sold_price': float(sold),
                    'beds': float((beds or 3) + (0 if i % 2 else 1)),
                    'baths': float((baths or 2) + (0.5 if i % 3 == 0 else 0)),
                    'sqft': comp_sqft,
                    'sold_date': f'2024-{i:02d}-15',
                }
            )
        adjusted = sum(c['sold_price'] / c['sqft'] for c in comps) / len(comps) * base_sqft
        return {'comps': comps, 'adjusted_estimate': round(adjusted, 2), 'demo_mode': True}

    async def get_rent(self, address: str) -> dict:
        seed = self._seed(address)
        return {'address': address, 'estimated_rent': float(1400 + seed % 2600), 'demo_mode': True}

    async def get_neighborhood(self, lat: float, lng: float) -> dict:
        seed = self._seed(f'{lat}-{lng}')
        return {
            'schools': [
                {'name': 'Demo Elementary', 'rating': 7 + seed % 3},
                {'name': 'Demo High', 'rating': 6 + seed % 4},
            ],
            'walk_score': 45 + seed % 45,
            'transit_score': 30 + seed % 50,
            'crime_index': 20 + seed % 60,
            'flood_risk': ['Low', 'Moderate', 'High'][seed % 3],
            'wildfire_risk': ['Low', 'Moderate', 'High'][(seed // 3) % 3],
            'hazard_notes': 'Demo hazard summary. Connect live APIs for production.',
            'demo_mode': True,
        }
