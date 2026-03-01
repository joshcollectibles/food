from pydantic import BaseModel, Field


class LookupRequest(BaseModel):
    address: str = Field(min_length=5, max_length=255)
    session_id: str = Field(default='anon')


class LookupResponse(BaseModel):
    place_id: str
    input_address: str
    normalized_address: str
    lat: float
    lng: float
    demo_mode: bool


class PropertyFacts(BaseModel):
    place_id: str
    beds: float | None = None
    baths: float | None = None
    sqft: int | None = None
    lot_size: int | None = None
    year_built: int | None = None
    property_type: str | None = None
    stories: float | None = None
    hoa_monthly: float | None = None
    last_sale_date: str | None = None
    last_sale_price: float | None = None
    zoning: str | None = None
    estimated_value: float
    confidence_score: float
    taxes_annual: float | None = None
    days_on_market: int | None = None
    price_per_sqft: float | None = None
    demo_mode: bool


class Comp(BaseModel):
    address: str
    distance_miles: float
    sold_price: float
    beds: float
    baths: float
    sqft: int
    sold_date: str


class CompsResponse(BaseModel):
    comps: list[Comp]
    adjusted_estimate: float
    demo_mode: bool


class RentResponse(BaseModel):
    address: str
    estimated_rent: float
    demo_mode: bool


class UnderwriteRequest(BaseModel):
    purchase_price: float
    down_payment: float
    rate: float
    term_years: int
    rent: float
    taxes: float
    insurance: float
    hoa: float
    vacancy: float
    maintenance: float
    mgmt_fee: float


class UnderwriteResponse(BaseModel):
    monthly_debt: float
    monthly_expenses: float
    noi_monthly: float
    monthly_cashflow: float
    cap_rate: float
    cash_on_cash_return: float
    dscr: float
