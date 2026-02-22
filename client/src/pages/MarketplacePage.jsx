import { useState } from 'react';
import GlassCard from '../components/GlassCard';
import { marketplaceProducts } from '../data/mockData';

export default function MarketplacePage() {
  const [selected, setSelected] = useState(null);
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-semibold">Local Marketplace</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{marketplaceProducts.map((p) => <GlassCard key={p.title}><div className="h-32 rounded-xl bg-zinc-800" /><h3 className="mt-3">{p.title}</h3><p className="text-zinc-400">{p.seller}</p><p className="text-accent">${p.price}</p><button onClick={() => setSelected(p)} className="mt-3 rounded-lg border border-border px-3 py-2 text-sm">View</button></GlassCard>)}</div>
      {selected && <div className="fixed inset-0 grid place-items-center bg-black/70 p-4"><GlassCard className="max-w-md"><h3 className="text-xl">{selected.title}</h3><p className="text-zinc-300">Seller: {selected.seller}</p><div className="mt-4 flex gap-2"><button className="rounded-lg bg-accent px-3 py-2">Buy Now</button><button className="rounded-lg border border-border px-3 py-2">Make Offer</button></div><button onClick={() => setSelected(null)} className="mt-3 text-sm">Close</button></GlassCard></div>}
    </div>
  );
}
