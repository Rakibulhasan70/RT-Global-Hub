"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

function SignupForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") || "/jobs";
  const supabase = createClient();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error: signupError } = await supabase.auth.signUp({
      email,
      password,
    });

    if (signupError) {
      setError(signupError.message);
      setLoading(false);
      return;
    }

    if (data.user) {
      const { error: profileError } = await supabase
        .from("candidates")
        .insert({ id: data.user.id });

      if (profileError) {
        setError(profileError.message);
        setLoading(false);
        return;
      }
    }

    router.push(redirectTo);
    router.refresh();
  }

  return (
    <main className="mx-auto max-w-md px-6 py-20">
      <p className="text-[15px] font-semibold text-orange-700">
        Job Seekers
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        Create your account
      </h1>
      <p className="mt-3 text-neutral-600">
        Create an account, then fill in your details when you apply to a
        role.
      </p>

      <form onSubmit={handleSignup} className="mt-10 space-y-5">
        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Email
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Password
          </label>
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-lg border border-neutral-950 bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-50"
        >
          {loading ? "Creating account..." : "Create Account"}
        </button>
      </form>

      <p className="mt-6 text-sm text-neutral-600">
        Already have an account?{" "}
        <Link
          href={`/candidates/login?redirect=${encodeURIComponent(redirectTo)}`}
          className="font-medium text-neutral-950 underline underline-offset-4"
        >
          Log in
        </Link>
      </p>
    </main>
  );
}

export default function CandidateSignupPage() {
  return (
    <Suspense fallback={<div className="mx-auto max-w-md px-6 py-20">Loading...</div>}>
      <SignupForm />
    </Suspense>
  );
}