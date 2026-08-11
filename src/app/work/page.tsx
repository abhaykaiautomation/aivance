import { SiteShell } from "@/components/site-shell";

const caseStudies = [
  {
    title: "Operations workflow automation for a mid-market services firm",
    summary:
      "Replaced a brittle spreadsheet process with a guided intake and decision workflow that reduced manual follow-up and gave leadership a clearer operating view.",
    result: "<!-- TODO: REAL CONTENT NEEDED -->",
  },
  {
    title: "Knowledge retrieval assistant for an internal support team",
    summary:
      "Built a focused internal assistant around a documented knowledge base so staff could find policy answers without waiting for a specialist.",
    result: "<!-- TODO: REAL CONTENT NEEDED -->",
  },
];

export default function WorkPage() {
  return (
    <SiteShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Work</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Case studies that stay specific and honest.
        </h1>
        <p className="mt-6 text-lg leading-8 text-zinc-400">
          The practice is building around concrete workflows and operational clarity, not broad AI promises.
        </p>
      </div>
      <div className="grid gap-6">
        {caseStudies.map((study) => (
          <article key={study.title} className="rounded-[1.75rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
            <h2 className="text-xl font-semibold text-white">{study.title}</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-400">{study.summary}</p>
            <p className="mt-6 text-sm font-medium text-emerald-300">{study.result}</p>
          </article>
        ))}
      </div>
      </div>
    </SiteShell>
  );
}
