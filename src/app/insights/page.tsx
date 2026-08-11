import { SiteShell } from "@/components/site-shell";

const posts = [
  {
    title: "What a useful AI pilot looks like",
    summary: "A practical framework for choosing a workflow that is meaningful enough to keep after the pilot phase.",
  },
];

export default function InsightsPage() {
  return (
    <SiteShell>
      <div className="mx-auto flex max-w-7xl flex-col gap-12 px-4 py-20 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Insights</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl">
          Practical thinking on real workflows.
        </h1>
      </div>
      <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl">
        {posts.map((post) => (
          <article key={post.title}>
            <h2 className="text-xl font-semibold text-white">{post.title}</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-400">{post.summary}</p>
          </article>
        ))}
      </div>
      </div>
    </SiteShell>
  );
}
