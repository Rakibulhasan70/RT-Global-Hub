"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { categoryLabel, jobCategories } from "@/lib/site";

const categories: readonly string[] = jobCategories;

export default function EditJobPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const supabase = createClient();

  const [loading, setLoading] = useState(true);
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
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function load() {
      const { data } = await supabase
        .from("jobs")
        .select("*")
        .eq("id", id)
        .single();

      if (data) {
        setForm({
          title: data.title ?? "",
          service_category: data.service_category ?? categories[0],
          location: data.location ?? "",
          employment_type: data.employment_type ?? "Full-time",
          description: data.description ?? "",
          requirements: data.requirements ?? "",
          pay_range: data.pay_range ?? "",
          status: data.status ?? "open",
        });
      }
      setLoading(false);
    }
    load();
  }, [id]);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const { error: updateError } = await supabase
      .from("jobs")
      .update(form)
      .eq("id", id);

    if (updateError) {
      setError(updateError.message);
      setSubmitting(false);
      return;
    }

    router.push("/admin/jobs");
    router.refresh();
  }

  async function handleDelete() {
    if (!confirm("Delete this job posting? This cannot be undone.")) return;
    setDeleting(true);

    const { error: deleteError } = await supabase
      .from("jobs")
      .delete()
      .eq("id", id);

    if (deleteError) {
      setError(deleteError.message);
      setDeleting(false);
      return;
    }

    router.push("/admin/jobs");
    router.refresh();
  }

  const inputClass =
    "mt-2 w-full border border-neutral-300 px-4 py-3 text-sm focus:border-neutral-950 focus:outline-none";
  const labelClass = "block text-sm font-medium text-neutral-700";

  if (loading) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-16">
        <p className="text-neutral-600">Loading...</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-2xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
        Admin
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        Edit Job Posting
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
          <label className={labelClass}>Service Category</label>
          <select
            value={form.service_category}
            onChange={(e) => update("service_category", e.target.value)}
            className={inputClass}
          >
            {(categories.includes(form.service_category)
              ? categories
              : [form.service_category, ...categories]
            ).map((c) => (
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

        <div className="flex gap-4">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 border border-neutral-950 bg-neutral-950 px-6 py-3 text-sm font-medium text-white transition hover:bg-neutral-800 disabled:opacity-50"
          >
            {submitting ? "Saving..." : "Save Changes"}
          </button>
          <button
            type="button"
            onClick={handleDelete}
            disabled={deleting}
            className="border border-red-600 px-6 py-3 text-sm font-medium text-red-600 transition hover:bg-red-600 hover:text-white disabled:opacity-50"
          >
            {deleting ? "Deleting..." : "Delete"}
          </button>
        </div>
      </form>
    </main>
  );
}