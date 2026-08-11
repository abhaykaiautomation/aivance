"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { HeroCanvas } from "@/components/hero-canvas";
import { SiteShell } from "@/components/site-shell";

const services = [
  {
    title: "Workflow design sprints",
    description: "Turn an unclear process into a reliable AI workflow in weeks, not months.",
    price: "$7k–$15k",
  },
  {
    title: "Operator copilots",
    description: "Deploy a focused tool to reduce repetitive work in a single team function.",
    price: "$12k–$30k",
  },
  {
    title: "Automation + integration",
    description: "Connect the workflow to actual systems so it becomes a durable operating layer.",
    price: "$18k–$45k",
  },
];

const trustPoints = [
  "Overlap hours committed in US Eastern and Central time",
  "Fixed-scope first engagement so the client can exit cheaply",
  "One named point of contact throughout delivery",
  "MSA + SOW, mutual NDA, and clear data handling from day one",
  "USD invoicing with ACH, wire, or Wise",
];

const workflowSteps = [
  {
    title: "Map the workflow",
    description: "We isolate the bottleneck, the owner, and the measurable output.",
    metric: "01",
  },
  {
    title: "Shape the system",
    description: "We design the AI layer, the handoff points, and the guardrails.",
    metric: "02",
  },
  {
    title: "Deploy with rhythm",
    description: "We launch in a way that feels operational, not experimental.",
    metric: "03",
  },
];

const faqs = [
  {
    question: "Why should I hire an offshore team?",
    answer: "The value is not geography. It is a focused operator who can build a narrow workflow, communicate clearly, and stay accountable over time.",
  },
  {
    question: "What if it does not work?",
    answer: "The first engagement is scoped to test a workflow in a low-risk way, with a clear exit point if the fit is wrong.",
  },
  {
    question: "Who owns the IP?",
    answer: "The deliverables and code are owned by the client under the standard engagement terms and contracting setup.",
  },
  {
    question: "How do you handle our data?",
    answer: "We document where data lives, who touches it, what is stored, and what happens on termination before implementation begins.",
  },
];

export default function HomePage() {
  return (
    <SiteShell>
      <motion.section
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, ease: "easeOut" }}
        className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:px-8 lg:py-24"
      >
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-sm font-medium text-emerald-300 shadow-[0_0_40px_rgba(52,211,153,0.12)]">
            <Sparkles size={14} />
            India-based • US-market delivery
          </div>
          <p className="mt-6 text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">AIVance</p>
          <h1 className="mt-4 text-5xl font-semibold tracking-[-0.03em] text-white sm:text-6xl lg:text-7xl">
            A 3D-led AI studio for operators who want momentum, not noise.
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-zinc-400">
            We help US operators build focused AI workflows that feel vivid, measurable, and operational from day one rather than turning into a six-month pilot with no owner.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300">
              Book a 20-minute call
              <ArrowRight size={16} />
            </Link>
            <Link href="/how-we-work" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/10 px-6 py-3 text-sm font-semibold text-zinc-200 transition hover:border-emerald-400/30 hover:text-white">
              See how we work
            </Link>
          </div>
          <div className="mt-8 flex flex-wrap gap-3 text-sm text-zinc-300">
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">Clear scope</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">Named delivery lead</span>
            <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2 backdrop-blur-sm">USD-friendly delivery</span>
          </div>
        </div>
        <div className="animate-float-soft">
          <HeroCanvas />
        </div>
      </motion.section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-[0_30px_90px_rgba(0,0,0,0.24)] backdrop-blur-xl sm:p-10">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Immersive showcase</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              A product-like experience for complex AI services.
            </h2>
            <p className="mt-6 max-w-2xl text-lg leading-8 text-zinc-400">
              We pair cinematic motion, spatial depth, and a measured delivery rhythm so the experience feels tangible before the first workshop even starts.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-3">
              {['Realtime motion', 'Layered depth', 'Operator-first'].map((item) => (
                <div key={item} className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-3 text-sm font-medium text-emerald-200">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-zinc-950/80 shadow-[0_30px_90px_rgba(0,0,0,0.28)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(52,211,153,0.22),_transparent_45%)]" />
            <div className="absolute left-4 top-4 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.28em] text-emerald-200">
              Live 3D motion
            </div>
            <div className="relative h-[420px] sm:h-[480px]">
              <HeroCanvas />
            </div>
          </div>
        </div>
      </section>

      <motion.section
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="rounded-[2rem] border border-emerald-400/20 bg-[linear-gradient(135deg,rgba(16,185,129,0.14),rgba(4,7,12,0.95))] p-8 shadow-[0_25px_90px_rgba(0,0,0,0.24)] sm:p-10">
          <div className="grid gap-8 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">How the studio works</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                A structured operating rhythm for teams that need momentum, not experimentation.
              </h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {workflowSteps.map((step, index) => (
                <motion.div
                  key={step.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: index * 0.08 }}
                  className="rounded-[1.4rem] border border-white/10 bg-zinc-950/70 p-5 backdrop-blur-xl"
                >
                  <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-300">{step.metric}</p>
                  <h3 className="mt-3 text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-zinc-400">{step.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">What we actually do</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              Productized services that are scoped for a specific workflow.
            </h2>
          </div>
          <Link href="/services" className="text-sm font-semibold text-emerald-300">
            View services →
          </Link>
        </div>
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              whileHover={{ y: -6, scale: 1.01 }}
              className="rounded-[1.75rem] border border-white/10 bg-[linear-gradient(145deg,rgba(8,13,19,0.95),rgba(14,20,28,0.9))] p-8 shadow-[0_22px_80px_rgba(0,0,0,0.3)] backdrop-blur-xl"
            >
              <h3 className="text-xl font-semibold text-white">{service.title}</h3>
              <p className="mt-4 text-sm leading-7 text-zinc-400">{service.description}</p>
              <p className="mt-6 text-sm font-semibold text-emerald-300">{service.price}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-emerald-400/15 bg-[radial-gradient(circle_at_top_left,rgba(16,185,129,0.2),transparent_38%),linear-gradient(135deg,rgba(16,185,129,0.08),rgba(5,7,11,0.95))] p-8 shadow-[0_30px_80px_rgba(0,0,0,0.2)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Proof</p>
          <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            One focused case study with a specific operational result.
          </h2>
          <p className="mt-6 max-w-3xl text-lg leading-8 text-zinc-400">
            TODO: real case-study result and evidence needed.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-emerald-400/20 bg-[linear-gradient(135deg,rgba(16,185,129,0.13),rgba(4,7,12,0.95))] p-8 shadow-[0_25px_80px_rgba(0,0,0,0.2)] sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">How we de-risk working with an offshore partner</p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {trustPoints.map((point) => (
              <div key={point} className="flex items-start gap-3 rounded-2xl border border-white/10 bg-zinc-950/60 p-4 text-sm leading-7 text-zinc-300">
                <CheckCircle2 className="mt-1 h-5 w-5 shrink-0 text-emerald-300" />
                <span>{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.08),rgba(255,255,255,0.03))] p-8 shadow-[0_20px_70px_rgba(0,0,0,0.2)] backdrop-blur-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Founder credibility</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white">Founder-led delivery, not agency theater.</h2>
            <p className="mt-6 text-lg leading-8 text-zinc-400">
              Before founding the practice, the founder built around operations, systems thinking, and practical delivery. That background is the distinction.
            </p>
          </div>
          <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(8,13,19,0.95),rgba(14,20,28,0.9))] p-8 shadow-[0_20px_70px_rgba(0,0,0,0.2)]">
            <h3 className="text-xl font-semibold text-white">Tech we build with</h3>
            <div className="mt-6 flex flex-wrap gap-3 text-sm text-zinc-300">
              {['Next.js', 'TypeScript', 'Python', 'Postgres', 'OpenAI API', 'Supabase'].map((item) => (
                <span key={item} className="rounded-full border border-white/10 px-4 py-2">
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-white/5 p-8 backdrop-blur-xl sm:p-10">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">FAQ</p>
          <div className="mt-8 space-y-6">
            {faqs.map((faq) => (
              <div key={faq.question} className="border-t border-white/10 pt-6 first:border-t-0 first:pt-0">
                <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
                <p className="mt-3 text-sm leading-7 text-zinc-400">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-white/10 bg-[linear-gradient(145deg,rgba(8,13,19,0.95),rgba(14,20,28,0.9))] p-8 shadow-[0_20px_70px_rgba(0,0,0,0.2)] sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">Ready to talk?</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white">Book the first conversation and see whether the fit is real.</h2>
            </div>
            <Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-emerald-300">
              Book a 20-minute call
              <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
