"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { company } from "@/lib/site";
import { createClient } from "@/lib/supabase/client";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/clients/request-staff", label: "For Employers" },
  { href: "/jobs", label: "Open Positions" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function SiteHeader() {
  const router = useRouter();
  const pathname = usePathname();
  const supabase = createClient();
  const [email, setEmail] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    async function loadUser() {
      const { data } = await supabase.auth.getUser();
      setEmail(data.user?.email ?? null);

      if (data.user) {
        const { data: profile } = await supabase
          .from("candidates")
          .select("first_name, last_name")
          .eq("id", data.user.id)
          .single();

        if (profile?.first_name) {
          setName(`${profile.first_name} ${profile.last_name ?? ""}`.trim());
        } else {
          setName(null);
        }

        const { data: adminCheck } = await supabase
          .from("admins")
          .select("id")
          .eq("id", data.user.id)
          .single();

        setIsAdmin(!!adminCheck);
      } else {
        setName(null);
        setIsAdmin(false);
      }
      setLoading(false);
    }
    loadUser();

    const { data: listener } = supabase.auth.onAuthStateChange(() => {
      loadUser();
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleLogout() {
    await supabase.auth.signOut();
    setMenuOpen(false);
    setMobileNavOpen(false);
    router.push("/");
    router.refresh();
  }

  const displayName = name || email?.split("@")[0] || "";
  const initial = displayName.charAt(0).toUpperCase();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <div className="border-b border-neutral-200 bg-neutral-50 text-sm text-neutral-600">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-6 py-2">
          <span>{company.name} · Lansdale, Pennsylvania</span>
          <span>
            <a href={company.phoneHref} className="font-medium text-neutral-900 hover:text-orange-700">
              {company.phoneDisplay}
            </a>
            <span className="mx-2">·</span>
            {company.hours}
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-50 border-b border-neutral-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Link href="/" className="flex items-center gap-3" onClick={() => setMobileNavOpen(false)}>
            <Image src="/logo.png" alt="RT Global Hub" width={44} height={44} className="rounded-lg" priority />
            <span className="font-heading text-xl font-bold leading-none tracking-tight">RT Global Hub</span>
          </Link>

          <nav className="hidden items-center gap-1 text-[15px] font-medium text-neutral-600 lg:flex" aria-label="Main">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-md px-3 py-2 transition hover:bg-neutral-100 hover:text-neutral-950 ${
                  isActive(link.href) ? "bg-neutral-100 text-neutral-950" : ""
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {!loading && (
              <>
                {email ? (
                  <div ref={menuRef} className="relative hidden lg:block">
                    <button
                      onClick={() => setMenuOpen((v) => !v)}
                      className="flex items-center gap-2 rounded-full border border-neutral-200 py-1 pl-1 pr-3 transition hover:border-neutral-950"
                    >
                      <span className="flex h-7 w-7 items-center justify-center rounded-full bg-neutral-950 text-xs font-semibold text-white">
                        {initial}
                      </span>
                      <span className="max-w-[120px] truncate text-sm font-medium text-neutral-800">
                        {displayName}
                      </span>
                    </button>

                    {menuOpen && (
                      <div className="absolute right-0 mt-2 w-48 rounded-lg border border-neutral-200 bg-white py-1 shadow-lg">
                        <div className="border-b border-neutral-100 px-4 py-2">
                          <p className="truncate text-xs text-neutral-500">{email}</p>
                        </div>
                        {isAdmin && (
                          <Link
                            href="/admin"
                            onClick={() => setMenuOpen(false)}
                            className="block px-4 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                          >
                            Admin Dashboard
                          </Link>
                        )}
                        <button
                          onClick={handleLogout}
                          className="block w-full px-4 py-2 text-left text-sm text-neutral-700 hover:bg-neutral-50"
                        >
                          Log Out
                        </button>
                      </div>
                    )}
                  </div>
                ) : (
                  <Link
                    href="/candidates/login"
                    className="hidden rounded-lg border border-neutral-300 px-4 py-2.5 text-sm font-semibold transition hover:border-neutral-950 lg:block"
                  >
                    Job Seeker Log In
                  </Link>
                )}
              </>
            )}
            <Link
              href="/clients/request-staff"
              className="hidden rounded-lg bg-neutral-950 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-neutral-800 lg:block"
            >
              Request Staff
            </Link>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileNavOpen((v) => !v)}
              className="flex h-11 w-11 items-center justify-center rounded-lg border border-neutral-200 lg:hidden"
              aria-label="Toggle menu"
              aria-expanded={mobileNavOpen}
            >
              <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
                {mobileNavOpen ? (
                  <path d="M2 2L16 16M16 2L2 16" stroke="currentColor" strokeWidth="1.5" />
                ) : (
                  <path d="M2 4H16M2 9H16M2 14H16" stroke="currentColor" strokeWidth="1.5" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav panel */}
        {mobileNavOpen && (
          <div className="border-t border-neutral-200 bg-white px-6 py-4 lg:hidden">
            <nav className="flex flex-col gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileNavOpen(false)}
                  className="rounded-md px-2 py-3 text-base font-medium text-neutral-700 hover:bg-neutral-50"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="mt-3 flex flex-col gap-2 border-t border-neutral-100 pt-3">
              <Link
                href="/clients/request-staff"
                onClick={() => setMobileNavOpen(false)}
                className="block rounded-lg bg-neutral-950 px-4 py-3 text-center text-sm font-semibold text-white"
              >
                Request Staff
              </Link>
              {email ? (
                <>
                  <p className="px-2 pt-2 text-xs text-neutral-500">{email}</p>
                  {isAdmin && (
                    <Link
                      href="/admin"
                      onClick={() => setMobileNavOpen(false)}
                      className="block px-2 py-3 text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                    >
                      Admin Dashboard
                    </Link>
                  )}
                  <button
                    onClick={handleLogout}
                    className="block w-full px-2 py-3 text-left text-sm font-medium text-neutral-700 hover:bg-neutral-50"
                  >
                    Log Out
                  </button>
                </>
              ) : (
                <Link
                  href="/candidates/login"
                  onClick={() => setMobileNavOpen(false)}
                  className="block rounded-lg border border-neutral-300 px-4 py-3 text-center text-sm font-semibold hover:border-neutral-950"
                >
                  Job Seeker Log In
                </Link>
              )}
            </div>
          </div>
        )}
      </header>
    </>
  );
}
