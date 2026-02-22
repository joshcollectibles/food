import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return <div className="grid min-h-[60vh] place-items-center text-center"><div><h1 className="text-6xl font-bold">404</h1><p className="text-zinc-400">Page not found.</p><Link className="mt-4 inline-block rounded-lg bg-accent px-4 py-2" to="/">Go home</Link></div></div>;
}
