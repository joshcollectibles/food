import GlassCard from '../components/GlassCard';

export default function AdminPage() {
  return <div className="space-y-4"><h2 className="text-3xl font-semibold">Admin Panel</h2><div className="grid gap-3 md:grid-cols-3">{['Manage Users', 'Flagged Content', 'Payout Queue'].map((x) => <GlassCard key={x}>{x}</GlassCard>)}</div></div>;
}
