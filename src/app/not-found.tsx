import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#05070b] px-4 text-center">
      <div>
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-emerald-300">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white">Page not found.</h1>
        <p className="mt-4 text-lg text-zinc-400">The page you are looking for does not exist.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-emerald-400 px-6 py-3 text-sm font-semibold text-zinc-950">
          Back home
        </Link>
      </div>
    </div>
  );
}
