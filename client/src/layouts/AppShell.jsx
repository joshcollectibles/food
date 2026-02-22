import { Outlet } from 'react-router-dom';
import Navbar from '../components/Navbar';

export default function AppShell() {
  return (
    <div className="min-h-screen bg-brand text-white dark:bg-brand dark:text-white">
      <Navbar />
      <main className="mx-auto max-w-7xl px-4 py-8"><Outlet /></main>
    </div>
  );
}
