'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, useParams } from 'next/navigation';
import { ScatterChart, Scatter, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts';

import { DemoBanner } from '@/components/demo-banner';
import { api } from '@/lib/api';
import { CompsResponse, PropertyFacts, RentResponse } from '@/lib/types';

const defaultAssumptions = {
  down_payment: 70000,
  rate: 6.5,
  term_years: 30,
  taxes: 3600,
  insurance: 1400,
  hoa: 150,
  vacancy: 0.05,
  maintenance: 0.08,
  mgmt_fee: 0.08,
};

export default function ReportPage() {
  const params = useParams<{ id: string }>();
  const search = useSearchParams();
  const [facts, setFacts] = useState<PropertyFacts | null>(null);
  const [comps, setComps] = useState<CompsResponse | null>(null);
  const [rent, setRent] = useState<RentResponse | null>(null);
  const [neighborhood, setNeighborhood] = useState<any>(null);
  const [underwrite, setUnderwrite] = useState<any>(null);
  const [assumptions, setAssumptions] = useState(defaultAssumptions);

  const address = search.get('address') || '';
  const lat = Number(search.get('lat') || 0);
  const lng = Number(search.get('lng') || 0);
  const placeId = params.id;

  useEffect(() => {
    async function load() {
      const [f, r] = await Promise.all([api.property(placeId), api.rent(address)]);
      setFacts(f);
      setRent(r);
      const [c, n] = await Promise.all([
        api.comps({ lat, lng, beds: f.beds, baths: f.baths, sqft: f.sqft }),
        api.neighborhood(lat, lng),
      ]);
      setComps(c);
      setNeighborhood(n);
    }
    load();
  }, [address, lat, lng, placeId]);

  useEffect(() => {
    if (!facts || !rent) return;
    api
      .underwrite({
        purchase_price: facts.estimated_value,
        rent: rent.estimated_rent,
        ...assumptions,
      })
      .then(setUnderwrite);
  }, [assumptions, facts, rent]);

  const demoMode = Boolean(facts?.demo_mode || comps?.demo_mode || rent?.demo_mode || search.get('demo') === 'true');

  const summaryTiles = useMemo(
    () => [
      { label: 'Estimated Value', value: `$${Math.round(facts?.estimated_value || 0).toLocaleString()}` },
      { label: 'Confidence', value: `${Math.round((facts?.confidence_score || 0) * 100)}%` },
      { label: 'Estimated Rent', value: `$${Math.round(rent?.estimated_rent || 0).toLocaleString()}/mo` },
      { label: 'Cap Rate', value: `${((underwrite?.cap_rate || 0) * 100).toFixed(2)}%` },
      { label: 'Cash-on-Cash', value: `${((underwrite?.cash_on_cash_return || 0) * 100).toFixed(2)}%` },
      { label: 'Price / Sqft', value: `$${facts?.price_per_sqft || 0}` },
    ],
    [facts, rent, underwrite],
  );

  if (!facts || !comps || !rent || !neighborhood) {
    return <main className="p-6">Loading property intelligence report…</main>;
  }

  return (
    <main className="mx-auto grid max-w-7xl grid-cols-1 gap-4 p-4 lg:grid-cols-[220px_1fr]">
      <aside className="no-print sticky top-4 h-fit card space-y-2">
        <h2 className="font-semibold">Sections</h2>
        {['Summary', 'Facts', 'Expenses', 'Comps', 'Neighborhood', 'Risk', 'Charts'].map((item) => (
          <a key={item} href={`#${item.toLowerCase()}`} className="block text-sm text-slate-700">
            {item}
          </a>
        ))}
        <button onClick={() => window.print()} className="mt-4 rounded-lg bg-slate-800 px-3 py-2 text-sm text-white">
          Export / Print PDF
        </button>
      </aside>

      <section className="space-y-4">
        <div className="card space-y-3">
          <h1 className="text-2xl font-bold">{address}</h1>
          <DemoBanner show={demoMode} />
        </div>

        <div id="summary" className="grid grid-cols-2 gap-3 md:grid-cols-3">
          {summaryTiles.map((tile) => (
            <div key={tile.label} className="card">
              <p className="text-xs uppercase text-slate-500">{tile.label}</p>
              <p className="text-xl font-semibold">{tile.value}</p>
            </div>
          ))}
        </div>

        <div id="facts" className="card">
          <h3 className="mb-2 text-lg font-semibold">Property Facts</h3>
          <div className="grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
            <p>Beds: {facts.beds}</p><p>Baths: {facts.baths}</p><p>Sqft: {facts.sqft}</p><p>Lot: {facts.lot_size}</p>
            <p>Year: {facts.year_built}</p><p>Type: {facts.property_type}</p><p>Stories: {facts.stories}</p><p>Zoning: {facts.zoning || 'Unknown'}</p>
            <p>Last Sale: {facts.last_sale_date}</p><p>Last Sale Price: ${Math.round(facts.last_sale_price || 0).toLocaleString()}</p><p>DOM: {facts.days_on_market || 'Unknown'}</p><p>HOA: ${facts.hoa_monthly || 0}/mo</p>
          </div>
        </div>

        <div id="expenses" className="card space-y-3">
          <h3 className="text-lg font-semibold">Taxes & Expenses / Underwriting</h3>
          <div className="grid grid-cols-2 gap-2 md:grid-cols-5">
            {Object.entries(assumptions).map(([key, val]) => (
              <label key={key} className="text-xs">
                {key}
                <input
                  className="mt-1 w-full rounded border px-2 py-1 text-sm"
                  type="number"
                  step="0.01"
                  value={val}
                  onChange={(e) => setAssumptions((s) => ({ ...s, [key]: Number(e.target.value) }))}
                />
              </label>
            ))}
          </div>
          {underwrite && (
            <div className="grid grid-cols-2 gap-2 text-sm md:grid-cols-4">
              <p>Monthly Debt: ${underwrite.monthly_debt}</p>
              <p>Monthly Expenses: ${underwrite.monthly_expenses}</p>
              <p>NOI: ${underwrite.noi_monthly}</p>
              <p>Monthly Cashflow: ${underwrite.monthly_cashflow}</p>
              <p>DSCR: {underwrite.dscr}</p>
            </div>
          )}
        </div>

        <div id="comps" className="card overflow-auto">
          <h3 className="text-lg font-semibold">Comparable Sales</h3>
          <table className="mt-2 min-w-full text-sm">
            <thead><tr className="text-left"><th>Address</th><th>Dist</th><th>Price</th><th>Sqft</th><th>B/B</th></tr></thead>
            <tbody>
              {comps.comps.map((c) => (
                <tr key={c.address} className="border-t">
                  <td>{c.address}</td><td>{c.distance_miles} mi</td><td>${Math.round(c.sold_price).toLocaleString()}</td><td>{c.sqft}</td><td>{c.beds}/{c.baths}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-2 text-sm">Adjusted comp estimate: ${Math.round(comps.adjusted_estimate).toLocaleString()}</p>
        </div>

        <div id="neighborhood" className="card">
          <h3 className="text-lg font-semibold">Neighborhood</h3>
          <p>Walk score: {neighborhood.walk_score} • Transit score: {neighborhood.transit_score} • Crime index: {neighborhood.crime_index}</p>
          <ul className="mt-2 list-inside list-disc text-sm">
            {neighborhood.schools.map((s: any) => <li key={s.name}>{s.name}: {s.rating}/10</li>)}
          </ul>
        </div>

        <div id="risk" className="card">
          <h3 className="text-lg font-semibold">Risk</h3>
          <p>Flood risk: <strong>{neighborhood.flood_risk}</strong></p>
          <p>Wildfire risk: <strong>{neighborhood.wildfire_risk}</strong></p>
          <p className="text-sm text-slate-600">{neighborhood.hazard_notes}</p>
        </div>

        <div id="charts" className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <div className="card h-72">
            <h4 className="font-semibold">Comps: Price vs Sqft</h4>
            <ResponsiveContainer width="100%" height="90%">
              <ScatterChart>
                <XAxis type="number" dataKey="sqft" name="Sqft" />
                <YAxis type="number" dataKey="sold_price" name="Price" />
                <Tooltip cursor={{ strokeDasharray: '3 3' }} />
                <Scatter data={comps.comps} fill="#0f172a" />
              </ScatterChart>
            </ResponsiveContainer>
          </div>
          <div className="card h-72">
            <h4 className="font-semibold">Rent vs Value Ratio</h4>
            <ResponsiveContainer width="100%" height="90%">
              <BarChart data={[{ name: 'Subject', ratio: ((rent.estimated_rent * 12) / facts.estimated_value) * 100 }]}>
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="ratio" fill="#1d4ed8" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>
    </main>
  );
}
