import { SiteShell } from "@/components/site-shell";

export default function ContactPage() {
  return (
    <SiteShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Contact</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Start with a short conversation.
        </h1>
        <p className="mt-6 text-lg leading-8 text-zinc-400">
          Share the workflow, the constraint, and the business outcome you want to improve. A 20-minute call is enough to assess fit.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <h2 className="text-xl font-semibold text-white">Email</h2>
          <p className="mt-3 text-zinc-300">hello@aivance.co</p>
          <h2 className="mt-8 text-xl font-semibold text-white">Booking</h2>
          <p className="mt-3 text-zinc-300">TODO: Cal.com booking link needed.</p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-zinc-950/70 p-8">
          <h2 className="text-xl font-semibold text-white">What to send</h2>
          <ul className="mt-4 space-y-3 text-sm leading-7 text-zinc-400">
            <li>• The workflow or process you want to improve</li>
            <li>• The metric or operational pain point</li>
            <li>• The timeline and budget guardrails</li>
          </ul>
        </div>
      </div>
      </div>
    </SiteShell>
  );
}
