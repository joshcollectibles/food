import { CompsResponse, LookupResponse, PropertyFacts, RentResponse } from './types';

const API = process.env.NEXT_PUBLIC_API_BASE_URL || 'http://localhost:8000';

async function fetcher<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`${API}${url}`, { ...init, headers: { 'Content-Type': 'application/json' }, cache: 'no-store' });
  if (!res.ok) throw new Error(`API error: ${res.status}`);
  return res.json();
}

export const api = {
  lookup: (address: string) => fetcher<LookupResponse>('/api/lookup', { method: 'POST', body: JSON.stringify({ address, session_id: 'anon-web' }) }),
  property: (placeId: string) => fetcher<PropertyFacts>(`/api/property?place_id=${encodeURIComponent(placeId)}`),
  comps: (q: { lat: number; lng: number; beds?: number; baths?: number; sqft?: number }) =>
    fetcher<CompsResponse>(`/api/comps?lat=${q.lat}&lng=${q.lng}&beds=${q.beds || ''}&baths=${q.baths || ''}&sqft=${q.sqft || ''}`),
  rent: (address: string) => fetcher<RentResponse>(`/api/rent?address=${encodeURIComponent(address)}`),
  neighborhood: (lat: number, lng: number) => fetcher<any>(`/api/neighborhood?lat=${lat}&lng=${lng}`),
  underwrite: (payload: any) => fetcher<any>('/api/underwrite', { method: 'POST', body: JSON.stringify(payload) }),
};
