"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export function ApplyButton({
  jobId,
  jobSlug,
}: {
  jobId: string;
  jobSlug: string;
}) {
  const supabase = createClient();
  const [loading, setLoading] = useState(true);
  const [loggedIn, setLoggedIn] = useState(false);
  const [applied, setApplied] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  useEffect(() => {
    async function check() {
      const { data } = await supabase.auth.getUser();

      if (!data.user) {
        setLoggedIn(false);
        setLoading(false);
        return;
      }

      setLoggedIn(true);

      const { data: existing } = await supabase
        .from("applications")
        .select("id")
        .eq("job_id", jobId)
        .eq("candidate_id", data.user.id)
        .maybeSingle();

      setApplied(!!existing);
      setLoading(false);
    }
    check();
  }, [jobId]);

  const applyUrl = `/jobs/${jobSlug}/apply`;
  const baseButton =
    "inline-flex items-center justify-center rounded-lg px-5 py-2.5 text-sm font-semibold transition whitespace-nowrap";

  if (loading) {
    return (
      <span className={`${baseButton} border border-neutral-200 text-neutral-300`}>
        Loading
      </span>
    );
  }

  if (applied) {
    return (
      <span
        className={`${baseButton} border border-neutral-200 bg-neutral-50 text-neutral-500`}
      >
        ✓ Applied
      </span>
    );
  }

  if (loggedIn) {
    return (
      <Link
        href={applyUrl}
        className={`${baseButton} border border-orange-700 bg-orange-700 text-white hover:bg-orange-800`}
      >
        Apply Now
      </Link>
    );
  }

  return (
    <>
      <button
        onClick={() => setModalOpen(true)}
        className={`${baseButton} border border-orange-700 bg-orange-700 text-white hover:bg-orange-800`}
      >
        Apply Now
      </button>

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-6"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="w-full max-w-sm rounded-2xl bg-white p-8 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-xl font-bold tracking-tight">
              Sign in to apply
            </h2>
            <p className="mt-2 text-sm text-neutral-600">
              Create an account or log in to apply for this position.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Link
                href={`/candidates/signup?redirect=${encodeURIComponent(
                  applyUrl
                )}`}
                className="block rounded-lg border border-neutral-950 bg-neutral-950 px-6 py-3 text-center text-sm font-medium text-white transition hover:bg-neutral-800"
              >
                Create Account
              </Link>
              <Link
                href={`/candidates/login?redirect=${encodeURIComponent(
                  applyUrl
                )}`}
                className="block rounded-lg border border-neutral-300 px-6 py-3 text-center text-sm font-medium text-neutral-700 transition hover:border-neutral-950 hover:text-neutral-950"
              >
                Log In
              </Link>
            </div>
            <button
              onClick={() => setModalOpen(false)}
              className="mt-4 w-full text-center text-sm text-neutral-500 hover:text-neutral-950"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </>
  );
}