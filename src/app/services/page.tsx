import Link from "next/link";
import { SiteShell } from "@/components/site-shell";

const services = [
  {
    name: "Workflow design sprints",
    outcome: "Turn a scattered process into a reliable AI workflow your team can actually run.",
    timeline: "3–4 weeks",
    price: "$7k–$15k",
  },
  {
    name: "Custom operator copilots",
    outcome: "Give your team a focused tool for a single high-friction task.",
    timeline: "4–8 weeks",
    price: "$12k–$30k",
  },
  {
    name: "Automation and data handoff",
    outcome: "Connect the workflow to your systems so it stops being a one-off experiment.",
    timeline: "6–10 weeks",
    price: "$18k–$45k",
  },
];

export default function ServicesPage() {
  return (
    <SiteShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-16 px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Services</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Productized work for teams that need a clear next step.
        </h1>
        <p className="mt-6 text-lg leading-8 text-zinc-400">
          Each engagement is scoped to a concrete workflow outcome, with a clear handoff and a path to keep the work operational.
        </p>
      </div>
      <div className="grid gap-6 lg:grid-cols-3">
        {services.map((service) => (
          <article key={service.name} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <h2 className="text-xl font-semibold text-white">{service.name}</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-400">{service.outcome}</p>
            <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-6 text-sm text-zinc-300">
              <span>{service.timeline}</span>
              <span className="text-emerald-300">{service.price}</span>
            </div>
          </article>
        ))}
      </div>
      <div className="rounded-[2rem] border border-emerald-400/20 bg-emerald-400/10 p-8 text-sm text-zinc-300">
        <p className="font-semibold uppercase tracking-[0.3em] text-emerald-300">Scope first</p>
        <p className="mt-3 max-w-2xl text-lg leading-8 text-zinc-200">
          The first engagement is intentionally narrow so a US buyer can evaluate the fit without committing to a long transformation program.
        </p>
        <Link href="/contact" className="mt-8 inline-flex items-center gap-2 text-emerald-300">
          Book a 20-minute call <span aria-hidden>→</span>
        </Link>
      </div>
      </div>
    </SiteShell>
  );
}
