import { SiteShell } from "@/components/site-shell";

const points = [
  "Overlap hours committed in US Eastern and Central time.",
  "A fixed-scope first engagement so the client can exit cheaply if the fit is wrong.",
  "A named single point of contact for delivery and communication.",
  "Contracting through MSA + SOW, mutual NDA, and a W-8BEN-E on file where relevant.",
  "Clear data handling, access boundaries, and termination provisions.",
  "USD invoicing with ACH, wire, or Wise payment rails.",
];

export default function HowWeWorkPage() {
  return (
    <SiteShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">How we work</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          The operating model is part of the value.
        </h1>
        <p className="mt-6 text-lg leading-8 text-zinc-400">
          This is designed to reduce the specific risk US buyers have when evaluating an offshore partner.
        </p>
      </div>
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        <ul className="space-y-4 text-sm leading-7 text-zinc-300">
          {points.map((point) => (
            <li key={point} className="flex gap-3">
              <span className="mt-1 h-2.5 w-2.5 rounded-full bg-emerald-300" />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </div>
      </div>
    </SiteShell>
  );
}
