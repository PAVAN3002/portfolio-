import Link from "next/link";
import { ArrowLeft, Compass } from "lucide-react";

export default function NotFound() {
  return (
    <main className="bg-grid-pattern flex min-h-screen flex-col items-center justify-center px-4 text-center">
      <div className="glass-card max-w-md rounded-2xl p-8 sm:p-10">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-violet-400">
          <Compass className="h-7 w-7" aria-hidden="true" />
        </div>
        <p className="mt-5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-violet-400">
          Error 404
        </p>
        <h1 className="mt-2 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Page Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">
          The page you are looking for doesn&apos;t exist or has been moved. Let&apos;s get you
          back to the portfolio.
        </p>
        <Link
          href="/"
          className="btn-gradient mt-6 inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>
      </div>
    </main>
  );
}
