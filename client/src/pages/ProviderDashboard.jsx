import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import GlassCard from '../components/GlassCard';

const data = [{ n: 'Mon', v: 240 }, { n: 'Tue', v: 360 }, { n: 'Wed', v: 300 }, { n: 'Thu', v: 500 }, { n: 'Fri', v: 620 }];

export default function ProviderDashboard() {
  return (
    <div className="space-y-4">
      <h2 className="text-3xl font-semibold">Provider Dashboard</h2>
      <div className="grid gap-3 md:grid-cols-4">{['$1,980 earnings', '24 bookings', '820 profile views', '4.9 rating'].map((s) => <GlassCard key={s}>{s}</GlassCard>)}</div>
      <GlassCard className="h-72"><ResponsiveContainer width="100%" height="100%"><LineChart data={data}><XAxis dataKey="n"/><YAxis/><Tooltip/><Line dataKey="v" stroke="#2563EB" /></LineChart></ResponsiveContainer></GlassCard>
    </div>
  );
}
