import Link from "next/link";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-lg font-bold tracking-tight">
          RT GLOBAL HUB
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-neutral-600 md:flex">
          <Link href="/services" className="hover:text-neutral-950">
            Services
          </Link>
          <Link href="/jobs" className="hover:text-neutral-950">
            Open Positions
          </Link>
          <Link href="/about" className="hover:text-neutral-950">
            About
          </Link>
          <Link href="/contact" className="hover:text-neutral-950">
            Contact
          </Link>
        </nav>
        <Link
          href="/contact"
          className="rounded-none border border-neutral-950 px-5 py-2 text-sm font-medium transition hover:bg-neutral-950 hover:text-white"
        >
          Get Started
        </Link>
      </div>
    </header>
  );
}