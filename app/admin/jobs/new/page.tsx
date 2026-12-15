"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { categoryLabel, jobCategories } from "@/lib/site";

const categories: readonly string[] = jobCategories;

function slugify(text: string) {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/\s+/g, "-");
}

export default function NewJobPage() {
  const router = useRouter();
  const supabase = createClient();

  const [form, setForm] = useState({
    title: "",
    service_category: categories[0],
    location: "",
    employment_type: "Full-time",
    description: "",
    requirements: "",
    pay_range: "",
    status: "open",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const baseSlug = slugify(form.title) || "job";
    const { data: taken } = await supabase
      .from("jobs")
      .select("slug")
      .like("slug", `${baseSlug}%`);
    const used = new Set((taken ?? []).map((j: { slug: string }) => j.slug));
    let slug = baseSlug;
    for (let n = 2; used.has(slug); n++) slug = `${baseSlug}-${n}`;

    const { error: insertError } = await supabase.from("jobs").insert({
      ...form,
      slug,
    });

    if (insertError?.code === "23505") {
      setError("A job with this link already exists. Change the title slightly and try again.");
      setSubmitting(false);
      return;
    }

    if (insertError) {
      setError(insertError.message);
      setSubmitting(false);
      return;
    }

    router.push("/admin/jobs");
    router.refresh();
  }

  const inputClass =
    "mt-2 w-full border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none";
  const labelClass = "block text-sm font-medium text-neutral-700";

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
        Admin
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        New Job Posting
      </h1>

      <form onSubmit={handleSubmit} className="mt-10 space-y-5">
        <div>
          <label className={labelClass}>
            Job Title <span className="text-red-600">*</span>
          </label>
          <input
            type="text"
            required
            value={form.title}
            onChange={(e) => update("title", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>
            Service Category <span className="text-red-600">*</span>
          </label>
          <select
            required
            value={form.service_category}
            onChange={(e) => update("service_category", e.target.value)}
            className={inputClass}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {categoryLabel(c)}
              </option>
            ))}
          </select>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className={labelClass}>
              Location <span className="text-red-600">*</span>
            </label>
            <input
              type="text"
              required
              value={form.location}
              onChange={(e) => update("location", e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className={labelClass}>Employment Type</label>
            <select
              value={form.employment_type}
              onChange={(e) => update("employment_type", e.target.value)}
              className={inputClass}
            >
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Temporary</option>
              <option>Temp-to-hire</option>
            </select>
          </div>
        </div>

        <div>
          <label className={labelClass}>Pay Range</label>
          <input
            type="text"
            placeholder="e.g. $16 - $19/hr"
            value={form.pay_range}
            onChange={(e) => update("pay_range", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Job Description</label>
          <textarea
            rows={5}
            value={form.description}
            onChange={(e) => update("description", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Requirements</label>
          <textarea
            rows={5}
            value={form.requirements}
            onChange={(e) => update("requirements", e.target.value)}
            className={inputClass}
          />
        </div>

        <div>
          <label className={labelClass}>Status</label>
          <select
            value={form.status}
            onChange={(e) => update("status", e.target.value)}
            className={inputClass}
          >
            <option value="open">Open</option>
            <option value="closed">Closed</option>
          </select>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full border border-neutral-950 bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-50"
        >
          {submitting ? "Creating..." : "Create Job Posting"}
        </button>
      </form>
    </main>
  );
}