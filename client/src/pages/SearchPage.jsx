import GlassCard from '../components/GlassCard';

export default function SearchPage() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-semibold">Unified Search</h2>
      <div className="grid gap-4 md:grid-cols-[300px_1fr]">
        <GlassCard>{['Relevance', 'Price', 'Top Rated', 'Newest', 'Distance'].map((f) => <p key={f} className="mb-2 text-sm">{f}</p>)}</GlassCard>
        <GlassCard className="min-h-96">Map + list split results with smart filters and alerts.</GlassCard>
      </div>
    </div>
  );
}
