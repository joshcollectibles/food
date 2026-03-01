'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { api } from '@/lib/api';

export function AddressSearch() {
  const [address, setAddress] = useState('1600 Pennsylvania Ave NW, Washington, DC 20500');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const result = await api.lookup(address);
      router.push(`/report/${encodeURIComponent(result.place_id)}?address=${encodeURIComponent(result.normalized_address)}&lat=${result.lat}&lng=${result.lng}&demo=${result.demo_mode}`);
    } catch (err) {
      setError('Unable to lookup that address. Please try another format.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmit} className="card space-y-3">
      <h1 className="text-2xl font-semibold">AddressIntel</h1>
      <p className="text-sm text-slate-600">Enter a US address to generate a deep real-estate intelligence report.</p>
      <input
        value={address}
        onChange={(e) => setAddress(e.target.value)}
        className="w-full rounded-lg border border-slate-300 px-3 py-2"
        placeholder="Street, City, State ZIP"
        required
      />
      {error && <p className="text-sm text-rose-600">{error}</p>}
      <button
        disabled={loading}
        className="w-full rounded-lg bg-slate-900 px-4 py-2 text-white disabled:opacity-50"
      >
        {loading ? 'Analyzing…' : 'Generate Report'}
      </button>
    </form>
  );
}
