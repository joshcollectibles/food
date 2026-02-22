import { useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import GlassCard from '../components/GlassCard';

const configs = {
  babysitting: ['Age Group', 'CPR', 'First Aid', 'Language', 'Experience'],
  tutoring: ['Subject', 'Grade', 'Session Type', 'Price', 'Rating'],
  training: ['Weight Loss', 'HIIT', 'Yoga', 'Virtual', 'Nutrition']
};

export default function ServicePage() {
  const { kind } = useParams();
  const filters = useMemo(() => configs[kind] || [], [kind]);
  const [mapMode, setMapMode] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-3xl font-semibold capitalize">{kind} Services</h2>
        <button className="rounded-xl border border-border px-4 py-2" onClick={() => setMapMode((v) => !v)}>{mapMode ? 'List View' : 'Map View'}</button>
      </div>
      <div className="grid gap-4 md:grid-cols-[260px_1fr]">
        <GlassCard className="h-fit">{filters.map((f) => <div key={f} className="mb-3 rounded-lg border border-border p-2 text-sm">{f}</div>)}</GlassCard>
        <div className="grid gap-3 md:grid-cols-2">{Array.from({ length: 6 }).map((_, i) => <GlassCard key={i}><h3 className="font-medium">{kind} Pro #{i + 1}</h3><p className="text-sm text-zinc-300">Top rated near you • response in 5 min</p><button className="mt-3 rounded-lg bg-accent px-3 py-2 text-sm">Quick Book</button></GlassCard>)}</div>
      </div>
    </div>
  );
}
