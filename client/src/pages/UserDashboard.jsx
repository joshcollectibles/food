import GlassCard from '../components/GlassCard';

export default function UserDashboard() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-semibold">User Dashboard</h2>
      <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">{['Upcoming bookings', 'Saved providers', 'Booking history', 'Reviews left', 'Payment methods', 'Loyalty points'].map((i) => <GlassCard key={i}><h3>{i}</h3><p className="text-sm text-zinc-400">Manage all account activity in one premium hub.</p></GlassCard>)}</div>
    </div>
  );
}
