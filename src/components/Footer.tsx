import Link from "next/link";

import { Logo } from "@/components/Logo";
import { FOOTER, SITE_NAME } from "@/lib/constants";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-slate-950/80 py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center justify-between gap-8 sm:flex-row sm:items-start">
          <div className="text-center sm:text-left">
            <Logo size="lg" />
            <p className="mt-2 text-sm text-slate-400">
              {SITE_NAME} — {FOOTER.tagline}
            </p>
          </div>
          <nav aria-label="Footer links" className="flex flex-wrap justify-center gap-6 text-sm text-slate-400">
            <Link
              href="#"
              className="hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 rounded-sm"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 rounded-sm"
            >
              Terms
            </Link>
            <Link
              href={FOOTER.creditUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-cyan-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400 rounded-sm"
            >
              {FOOTER.credit}
            </Link>
          </nav>
        </div>
        <p className="mt-8 text-center text-xs text-slate-500">
          © {year} {SITE_NAME}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
