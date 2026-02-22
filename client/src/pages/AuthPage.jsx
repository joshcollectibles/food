export default function AuthPage() {
  return (
    <div className="mx-auto max-w-xl rounded-2xl border border-border bg-white/5 p-6">
      <h2 className="text-3xl font-semibold">Sign Up / Log In</h2>
      <p className="mt-2 text-zinc-400">Role-based onboarding for Customer, Provider, or Seller with step-by-step flow.</p>
      <div className="mt-4 grid gap-2"><input className="rounded-lg border border-border bg-transparent p-2" placeholder="Email"/><input className="rounded-lg border border-border bg-transparent p-2" placeholder="Password"/></div>
      <button className="mt-4 rounded-lg bg-accent px-4 py-2">Continue</button>
    </div>
  );
}
