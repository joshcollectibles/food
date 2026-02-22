import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import GlassCard from '../components/GlassCard';
import { categories, featuredProviders } from '../data/mockData';

export default function HomePage() {
  return (
    <div className="space-y-8">
      <section className="grid gap-6 rounded-3xl border border-border bg-gradient-to-br from-blue-950/50 to-transparent p-8 md:grid-cols-2">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl font-semibold leading-tight md:text-5xl">Book trusted local help in minutes.</h1>
          <p className="mt-4 text-zinc-300">From babysitters to tutors to neighborhood goods, Local connects you to premium nearby services.</p>
          <div className="mt-6 flex gap-3"><button className="rounded-xl bg-accent px-4 py-2">Find a Service</button><button className="rounded-xl border border-border px-4 py-2">Become a Provider</button></div>
        </motion.div>
        <GlassCard>
          <div className="flex items-center gap-2 rounded-xl border border-border bg-black/30 p-3"><Search size={16} /><input placeholder="Search services, categories, providers" className="w-full bg-transparent outline-none" /></div>
          <div className="mt-4 flex flex-wrap gap-2">{categories.map((c) => <span key={c} className="rounded-full border border-border px-3 py-1 text-xs">{c}</span>)}</div>
        </GlassCard>
      </section>
      <section className="grid gap-4 md:grid-cols-3">{featuredProviders.map((p) => <GlassCard key={p.name}><h3 className="font-medium">{p.name}</h3><p className="text-sm text-zinc-300">{p.bio}</p><p className="mt-2 text-accent">{p.price} • ⭐ {p.rating}</p></GlassCard>)}</section>
      <section className="grid gap-4 md:grid-cols-3">{['Discover', 'Book instantly', 'Pay securely'].map((s, i) => <GlassCard key={s}><p className="text-accent">0{i + 1}</p><h4 className="mt-2 text-lg">{s}</h4></GlassCard>)}</section>
    </div>
  );
}
