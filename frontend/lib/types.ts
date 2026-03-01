export type LookupResponse = {
  place_id: string;
  input_address: string;
  normalized_address: string;
  lat: number;
  lng: number;
  demo_mode: boolean;
};

export type PropertyFacts = {
  place_id: string;
  beds: number;
  baths: number;
  sqft: number;
  lot_size: number;
  year_built: number;
  property_type: string;
  stories: number;
  hoa_monthly: number;
  last_sale_date: string;
  last_sale_price: number;
  zoning: string;
  estimated_value: number;
  confidence_score: number;
  taxes_annual: number;
  days_on_market: number;
  price_per_sqft: number;
  demo_mode: boolean;
};

export type Comp = {
  address: string;
  distance_miles: number;
  sold_price: number;
  beds: number;
  baths: number;
  sqft: number;
  sold_date: string;
};

export type CompsResponse = { comps: Comp[]; adjusted_estimate: number; demo_mode: boolean };
export type RentResponse = { address: string; estimated_rent: number; demo_mode: boolean };
