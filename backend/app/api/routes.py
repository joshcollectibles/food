from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.db.session import get_db
from app.models.lookup import LookupHistory
from app.schemas.property import (
    CompsResponse,
    LookupRequest,
    LookupResponse,
    PropertyFacts,
    RentResponse,
    UnderwriteRequest,
    UnderwriteResponse,
)
from app.services.cache import TTLCache
from app.services.provider_service import get_provider
from app.services.underwrite import calculate_underwrite
from app.core.config import get_settings

router = APIRouter(prefix='/api')
settings = get_settings()
cache = TTLCache(settings.cache_ttl_seconds, settings.redis_url)
provider = get_provider()


def cached(key: str, fn):
    value = cache.get(key)
    if value:
        return value
    return None


@router.post('/lookup', response_model=LookupResponse)
async def lookup(payload: LookupRequest, db: Session = Depends(get_db)):
    key = f'lookup:{payload.address}'
    result = cache.get(key)
    if not result:
        result = await provider.lookup(payload.address)
        cache.set(key, result)

    record = LookupHistory(
        session_id=payload.session_id,
        input_address=payload.address,
        normalized_address=result['normalized_address'],
        lat=result['lat'],
        lng=result['lng'],
        snapshot_json=result,
    )
    db.add(record)
    db.commit()
    return result


@router.get('/property', response_model=PropertyFacts)
async def property_details(place_id: str):
    key = f'property:{place_id}'
    result = cache.get(key)
    if not result:
        result = await provider.get_facts(place_id)
        cache.set(key, result)
    return result


@router.get('/comps', response_model=CompsResponse)
async def comps(lat: float, lng: float, beds: float | None = None, baths: float | None = None, sqft: int | None = None):
    key = f'comps:{lat}:{lng}:{beds}:{baths}:{sqft}'
    result = cache.get(key)
    if not result:
        result = await provider.get_comps(lat, lng, beds, baths, sqft)
        cache.set(key, result)
    return result


@router.get('/rent', response_model=RentResponse)
async def rent(address: str):
    key = f'rent:{address}'
    result = cache.get(key)
    if not result:
        result = await provider.get_rent(address)
        cache.set(key, result)
    return result


@router.get('/neighborhood')
async def neighborhood(lat: float, lng: float):
    key = f'neighborhood:{lat}:{lng}'
    result = cache.get(key)
    if not result:
        result = await provider.get_neighborhood(lat, lng)
        cache.set(key, result)
    return result


@router.post('/underwrite', response_model=UnderwriteResponse)
async def underwrite(payload: UnderwriteRequest):
    if payload.down_payment > payload.purchase_price:
        raise HTTPException(status_code=400, detail='Down payment cannot exceed purchase price')
    return calculate_underwrite(payload.model_dump())
