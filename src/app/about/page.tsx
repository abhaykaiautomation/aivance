import { SiteShell } from "@/components/site-shell";

export default function AboutPage() {
  return (
    <SiteShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-start">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">About</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Founder-led consulting built around reliable delivery.
          </h1>
          <p className="mt-6 text-lg leading-8 text-zinc-400">
            RRS Enterprises operates as an India-based consultancy with a practical, delivery-first approach to AI adoption. The work is shaped by operating constraints, not abstract experimentation.
          </p>
        </div>
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-zinc-400">Before founding the practice</p>
          <p className="mt-4 text-lg leading-8 text-zinc-200">
            TODO: real founder bio and headshot needed.
          </p>
        </div>
      </div>
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-[1.75rem] border border-white/10 bg-zinc-950/70 p-8">
          <h2 className="text-xl font-semibold text-white">Entity details</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            Registered Indian firm, Udyam MSME micro, operating in management consultancy and computer consultancy / IT services.
          </p>
        </div>
        <div className="rounded-[1.75rem] border border-white/10 bg-zinc-950/70 p-8">
          <h2 className="text-xl font-semibold text-white">How we work with US clients</h2>
          <p className="mt-4 text-sm leading-7 text-zinc-400">
            Clear scope, clear data handling, and a named point of contact from day one.
          </p>
        </div>
      </div>
      </div>
    </SiteShell>
  );
}
