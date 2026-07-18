"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

export function SiteHeader() {
  const router = useRouter();
  const supabase = createClient();
  const [email, setEmail] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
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
    router.push("/");
    router.refresh();
  }

  const displayName = name || email?.split("@")[0] || "";
  const initial = displayName.charAt(0).toUpperCase();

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
          <Link href="/clients/request-staff" className="hover:text-neutral-950">
            Request Staff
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

        {!loading && (
          <>
            {email ? (
              <div ref={menuRef} className="relative">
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
                  <div className="absolute right-0 mt-2 w-48 border border-neutral-200 bg-white py-1 shadow-lg">
                    <div className="border-b border-neutral-100 px-4 py-2">
                      <p className="truncate text-xs text-neutral-500">
                        {email}
                      </p>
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
                className="border border-neutral-950 px-5 py-2 text-sm font-medium transition hover:bg-neutral-950 hover:text-white"
              >
                Log In
              </Link>
            )}
          </>
        )}
      </div>
    </header>
  );
}