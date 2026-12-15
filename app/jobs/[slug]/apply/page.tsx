"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

export default function ApplyPage() {
  const { slug } = useParams<{ slug: string }>();
  const router = useRouter();
  const supabase = createClient();

  const [checking, setChecking] = useState(true);
  const [userId, setUserId] = useState<string | null>(null);
  const [job, setJob] = useState<{ id: string; title: string } | null>(null);

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [country, setCountry] = useState("");
  const [state, setState] = useState("");
  const [zipCode, setZipCode] = useState("");
  const [mobile, setMobile] = useState("");
  const [phone, setPhone] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [documentFile, setDocumentFile] = useState<File | null>(null);
  const [coverNote, setCoverNote] = useState("");

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [alreadyApplied, setAlreadyApplied] = useState(false);

  useEffect(() => {
    async function init() {
      const { data: userData } = await supabase.auth.getUser();

      if (!userData.user) {
        router.push(`/candidates/login?redirect=${encodeURIComponent(`/jobs/${slug}/apply`)}`);
        return;
      }
      setUserId(userData.user.id);

      const { data: jobData } = await supabase
        .from("jobs")
        .select("id, title")
        .eq("slug", slug)
        .single();

      if (!jobData) {
        setError("This job could not be found.");
        setChecking(false);
        return;
      }
      setJob(jobData);

      const { data: existing } = await supabase
        .from("applications")
        .select("id")
        .eq("job_id", jobData.id)
        .eq("candidate_id", userData.user.id)
        .maybeSingle();
      if (existing) setAlreadyApplied(true);

      setChecking(false);
    }
    init();
  }, [slug]);

  function safeName(name: string) {
    return name.replace(/[^a-zA-Z0-9._-]+/g, "_").slice(-100);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!userId || !job) return;
    if (!resumeFile) {
      setError("Please upload your resume/CV.");
      return;
    }

    setSubmitting(true);

    const resumePath = `${userId}/resume-${Date.now()}-${safeName(resumeFile.name)}`;
    const { error: resumeUploadError } = await supabase.storage
      .from("candidate-files")
      .upload(resumePath, resumeFile);

    if (resumeUploadError) {
      setError(resumeUploadError.message);
      setSubmitting(false);
      return;
    }

    const { data: resumeUrlData } = supabase.storage
      .from("candidate-files")
      .getPublicUrl(resumePath);

    let documentUrl: string | null = null;
    if (documentFile) {
      const docPath = `${userId}/document-${Date.now()}-${safeName(documentFile.name)}`;
      const { error: docUploadError } = await supabase.storage
        .from("candidate-files")
        .upload(docPath, documentFile);

      if (docUploadError) {
        setError(docUploadError.message);
        setSubmitting(false);
        return;
      }

      const { data: docUrlData } = supabase.storage
        .from("candidate-files")
        .getPublicUrl(docPath);
      documentUrl = docUrlData.publicUrl;
    }

    // upsert, so the profile row is created if sign-up couldn't create it
    // (for example when the account was confirmed by email first)
    const { error: profileError } = await supabase
      .from("candidates")
      .upsert({
        id: userId,
        first_name: firstName,
        last_name: lastName,
        address,
        city,
        country,
        state,
        zip_code: zipCode,
        mobile,
        phone,
        resume_url: resumeUrlData.publicUrl,
        document_url: documentUrl,
      });

    if (profileError) {
      setError(profileError.message);
      setSubmitting(false);
      return;
    }

    const { error: applicationError } = await supabase
      .from("applications")
      .insert({
        job_id: job.id,
        candidate_id: userId,
        cover_note: coverNote,
      });

    if (applicationError?.code === "23505") {
      setAlreadyApplied(true);
      setSubmitting(false);
      return;
    }

    if (applicationError) {
      setError(applicationError.message);
      setSubmitting(false);
      return;
    }

    setSubmitted(true);
    setSubmitting(false);
  }

  if (checking) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-20">
        <p className="text-neutral-600">Loading...</p>
      </main>
    );
  }

  if (alreadyApplied && !submitted) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          You already applied
        </h1>
        <p className="mt-4 text-neutral-600">
          Your application for {job?.title} is already with us.
        </p>
        <Link
          href="/jobs"
          className="mt-8 inline-block rounded-lg border border-orange-700 bg-orange-700 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-800"
        >
          View other positions
        </Link>
      </main>
    );
  }

  if (submitted) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-20 text-center">
        <h1 className="text-3xl font-bold tracking-tight">
          Application submitted
        </h1>
        <p className="mt-4 text-neutral-600">
          Thanks for applying to {job?.title}. We&apos;ll review your
          application and reach out if it&apos;s a good fit.
        </p>
        <Link
          href="/jobs"
          className="mt-8 inline-block border border-neutral-950 bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800"
        >
          View other positions
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-20">
      <p className="text-[15px] font-semibold text-orange-700">
        Apply
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        {job ? `Apply for ${job.title}` : "Apply"}
      </h1>

      <form onSubmit={handleSubmit} className="mt-10 space-y-8">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Documents
          </h2>
          <div className="mt-4 space-y-5">
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                Resume / CV <span className="text-red-600">*</span>
              </label>
              <input
                type="file"
                required
                accept=".pdf,.doc,.docx"
                onChange={(e) => setResumeFile(e.target.files?.[0] ?? null)}
                className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-neutral-700">
                Additional document
              </label>
              <input
                type="file"
                accept=".pdf,.doc,.docx,.jpg,.png"
                onChange={(e) => setDocumentFile(e.target.files?.[0] ?? null)}
                className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm"
              />
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Personal Information
          </h2>
          <div className="mt-4 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  First name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Last name <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700">
                Address <span className="text-red-600">*</span>
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  City <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Country <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  State <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={state}
                  onChange={(e) => setState(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Zip code <span className="text-red-600">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={zipCode}
                  onChange={(e) => setZipCode(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Contact Information
          </h2>
          <div className="mt-4 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Mobile <span className="text-red-600">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-neutral-700">
                  Phone <span className="text-red-600"></span>
                </label>
                <input
                  type="tel"
                
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-neutral-700">
            Cover note (optional)
          </label>
          <textarea
            rows={4}
            value={coverNote}
            onChange={(e) => setCoverNote(e.target.value)}
            className="mt-2 w-full rounded-lg border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none"
            placeholder="Tell us why you're a good fit for this role."
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full rounded-lg border border-neutral-950 bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-50"
        >
          {submitting ? "Submitting..." : "Submit Application"}
        </button>
      </form>
    </main>
  );
}