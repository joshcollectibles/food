import { Menu, Moon, Sun } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  ['Babysitting', '/services/babysitting'],
  ['Tutoring', '/services/tutoring'],
  ['Personal Training', '/services/training'],
  ['Marketplace', '/marketplace']
];

export default function Navbar() {
  const { theme, setTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-brand/80 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
        <Link to="/" className="text-2xl font-semibold">Local</Link>
        <div className="hidden gap-6 md:flex">
          {navItems.map(([label, to]) => (
            <Link key={to} to={to} className="text-sm text-zinc-300 transition hover:text-white">{label}</Link>
          ))}
        </div>
        <div className="flex items-center gap-2">
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} className="rounded-lg border border-border p-2">
            {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
          </motion.button>
          <button className="rounded-lg border border-border p-2 md:hidden"><Menu size={16} /></button>
        </div>
      </nav>
    </header>
  );
}
