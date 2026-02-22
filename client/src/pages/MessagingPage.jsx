import GlassCard from '../components/GlassCard';

export default function MessagingPage() {
  return (
    <div className="grid h-[70vh] gap-4 md:grid-cols-[280px_1fr]">
      <GlassCard>{['Ava Trainer', 'Mia Sitter', 'Noah Tutor'].map((n) => <div key={n} className="mb-2 rounded-lg border border-border p-2">{n}</div>)}</GlassCard>
      <GlassCard className="flex flex-col justify-between"><div><p className="mb-2 text-zinc-400">Real-time messaging with booking cards, files, and read receipts.</p></div><div className="flex gap-2"><input className="flex-1 rounded-lg border border-border bg-transparent p-2" placeholder="Type message"/><button className="rounded-lg bg-accent px-4">Send</button></div></GlassCard>
    </div>
  );
}
