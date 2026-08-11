import Link from "next/link";
import { ArrowRight, Home, Menu } from "lucide-react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/how-we-work", label: "How we work" },
  { href: "/contact", label: "Contact" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(110,231,183,0.15),_transparent_40%),#05070b] text-zinc-100">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#05070b]/90 shadow-[0_20px_80px_rgba(0,0,0,0.22)] backdrop-blur-2xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <Link href="/" className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1.5 text-sm font-semibold uppercase tracking-[0.35em] text-zinc-100 shadow-[0_0_0_1px_rgba(255,255,255,0.04)_inset] transition hover:border-emerald-300 hover:bg-emerald-400/20 panel-glow">
              <Home size={14} />
              AIVance
            </Link>
            <span className="hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.3em] text-zinc-400 sm:inline-flex">
              AI studio
            </span>
          </div>
          <nav className="hidden items-center gap-2 rounded-full border border-white/10 bg-white/5 p-1.5 text-sm text-zinc-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)] md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-full px-3 py-1.5 transition hover:bg-white/10 hover:text-white"
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-emerald-400/15 px-4 py-2 text-sm font-medium text-emerald-300 transition hover:border-emerald-300 hover:bg-emerald-400/25 panel-glow"
          >
            Book a call
            <ArrowRight size={16} />
          </Link>
        </div>
      </header>

      <main>{children}</main>

      <footer className="border-t border-white/10 bg-[#040508]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 text-sm text-zinc-400 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div>
            <p className="font-semibold uppercase tracking-[0.3em] text-zinc-200">RRS Enterprises</p>
            <p className="mt-2 max-w-xl text-zinc-500">
              An India-based management and IT consulting practice helping US operators build practical AI workflows without the usual agency fog.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/privacy" className="transition hover:text-white">
              Privacy
            </Link>
            <Link href="/terms" className="transition hover:text-white">
              Terms
            </Link>
            <Link href="/contact" className="transition hover:text-white">
              Contact
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
