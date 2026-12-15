"use client";

import { useState } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";
import { company } from "@/lib/site";

export default function RequestStaffPage() {
  const supabase = createClient();

  const [form, setForm] = useState({
    purchase_order_number: "",
    company_name: "",
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    start_date: "",
    days_hours: "",
    expected_length: "",
    number_employees: "",
    title_position: "",
    job_description: "",
    reports_to: "",
    reports_to_title: "",
    department: "",
    location_address: "",
    location_city: "",
    location_state: "",
    location_zip: "",
  });

  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setSubmitting(true);

    const { error: insertError } = await supabase
      .from("client_requests")
      .insert(form);

    if (insertError) {
      setError(insertError.message);
      setSubmitting(false);
      return;
    }

    setSubmitted(true);
    setSubmitting(false);
  }

  if (submitted) {
    return (
      <main className="mx-auto max-w-2xl px-6 py-24 text-center">
        <p className="text-[15px] font-semibold text-orange-700">Job order sent</p>
        <h1 className="mt-2 text-4xl font-bold tracking-tight">
          Request received
        </h1>
        <p className="mt-4 text-neutral-600">
          Thanks for reaching out. Our team will review your job order and
          contact you shortly.
        </p>
      </main>
    );
  }

  const inputClass =
    "mt-2 w-full rounded-lg border border-neutral-300 bg-white px-4 py-3 text-base focus:border-neutral-950 focus:outline-none focus:ring-2 focus:ring-orange-200";
  const labelClass = "block text-[15px] font-medium text-neutral-800";

  return (
    <main>
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6 py-14 md:py-20">
          <p className="text-sm text-neutral-500">
            <Link href="/" className="hover:text-neutral-950">Home</Link> / For Employers
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Request staff</h1>
          <p className="mt-5 max-w-2xl text-lg text-neutral-600">
            Complete the job order below and our team will follow up with the right workers, fast. Fields marked{" "}
            <span className="text-orange-700">*</span> are required.
          </p>
        </div>
      </section>

      <div className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-14 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Contact Information */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 md:p-8">
          <h2 className="font-heading text-xl font-semibold text-neutral-950">
            Contact Information
          </h2>
          <div className="mt-4 space-y-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Purchase Order Number</label>
                <input
                  type="text"
                  value={form.purchase_order_number}
                  onChange={(e) =>
                    update("purchase_order_number", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  Company Name <span className="text-orange-700">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.company_name}
                  onChange={(e) => update("company_name", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  First Name <span className="text-orange-700">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.first_name}
                  onChange={(e) => update("first_name", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  Last Name <span className="text-orange-700">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.last_name}
                  onChange={(e) => update("last_name", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Email Address <span className="text-orange-700">*</span>
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => update("email", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  Phone Number <span className="text-orange-700">*</span>
                </label>
                <input
                  type="tel"
                  required
                  value={form.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>
                Company Address <span className="text-orange-700">*</span>
              </label>
              <p className="mt-1 text-xs text-neutral-500">
                Your business&apos;s own address, for our records.
              </p>
              <input
                type="text"
                required
                placeholder="Street address"
                value={form.address}
                onChange={(e) => update("address", e.target.value)}
                className={inputClass}
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className={labelClass}>
                  City <span className="text-orange-700">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.city}
                  onChange={(e) => update("city", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  State <span className="text-orange-700">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.state}
                  onChange={(e) => update("state", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>
                  ZIP <span className="text-orange-700">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={form.zip}
                  onChange={(e) => update("zip", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Job Order Requirements */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 md:p-8">
          <h2 className="font-heading text-xl font-semibold text-neutral-950">
            Job Order Requirements
          </h2>
          <div className="mt-4 space-y-5">
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className={labelClass}>Start Date</label>
                <input
                  type="date"
                  value={form.start_date}
                  onChange={(e) => update("start_date", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Days / Hours</label>
                <input
                  type="text"
                  placeholder="e.g. Mon-Fri, 9am-5pm"
                  value={form.days_hours}
                  onChange={(e) => update("days_hours", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Expected Length of Job</label>
                <input
                  type="text"
                  placeholder="e.g. 3 months"
                  value={form.expected_length}
                  onChange={(e) =>
                    update("expected_length", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>
                  Number of Employees Requested
                </label>
                <input
                  type="number"
                  min="1"
                  value={form.number_employees}
                  onChange={(e) =>
                    update("number_employees", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Title / Position</label>
                <input
                  type="text"
                  value={form.title_position}
                  onChange={(e) => update("title_position", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Job Description</label>
              <textarea
                rows={5}
                value={form.job_description}
                onChange={(e) => update("job_description", e.target.value)}
                className={inputClass}
                placeholder="Describe the role, responsibilities, and any specific requirements."
              />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label className={labelClass}>Reports To</label>
                <input
                  type="text"
                  value={form.reports_to}
                  onChange={(e) => update("reports_to", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>Title</label>
                <input
                  type="text"
                  value={form.reports_to_title}
                  onChange={(e) =>
                    update("reports_to_title", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Department</label>
              <input
                type="text"
                value={form.department}
                onChange={(e) => update("department", e.target.value)}
                className={inputClass}
              />
            </div>
          </div>
        </div>

        {/* Location of Assignment - where staff will actually work */}
        <div className="rounded-2xl border border-neutral-200 bg-white p-6 md:p-8">
          <h2 className="font-heading text-xl font-semibold text-neutral-950">
            Location of Assignment
          </h2>
          <p className="mt-1 text-xs text-neutral-500">
            Where the staff will actually be working, if different from your
            company address above.
          </p>
          <div className="mt-4 space-y-5">
            <div>
              <label className={labelClass}>Address</label>
              <input
                type="text"
                value={form.location_address}
                onChange={(e) =>
                  update("location_address", e.target.value)
                }
                className={inputClass}
                placeholder="Street address"
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-3">
              <div>
                <label className={labelClass}>City</label>
                <input
                  type="text"
                  value={form.location_city}
                  onChange={(e) => update("location_city", e.target.value)}
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>State</label>
                <input
                  type="text"
                  value={form.location_state}
                  onChange={(e) =>
                    update("location_state", e.target.value)
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className={labelClass}>ZIP</label>
                <input
                  type="text"
                  value={form.location_zip}
                  onChange={(e) => update("location_zip", e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          </div>
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-orange-700 px-6 text-[15px] font-semibold text-white transition hover:bg-orange-800 disabled:opacity-50 sm:w-auto"
        >
          {submitting ? "Submitting..." : "Submit Request"}
        </button>
        <p className="text-sm text-neutral-500">
          By submitting, you agree that we may contact you about this request. See our{" "}
          <Link href="/privacy" className="underline underline-offset-4">Privacy Policy</Link>.
        </p>
      </form>

      <aside className="space-y-4">
        <div className="rounded-2xl border border-neutral-200 p-6">
          <h2 className="font-heading text-xl font-semibold">What happens next</h2>
          <ol className="mt-3 list-decimal space-y-2 pl-5 text-neutral-700">
            <li>We review your job order.</li>
            <li>We call or email you to confirm details, timing and rates.</li>
            <li>We match workers and confirm their start date with you.</li>
          </ol>
        </div>
        <div className="rounded-2xl border border-neutral-200 p-6">
          <h2 className="font-heading text-xl font-semibold">Prefer to talk?</h2>
          <p className="mt-2 text-neutral-600">Call us {company.hoursLong}.</p>
          <p className="mt-3">
            <a href={company.phoneHref} className="font-semibold hover:text-orange-700">{company.phoneDisplay}</a>
            <br />
            <a href={`mailto:${company.email}`} className="break-all text-neutral-700 hover:text-orange-700">{company.email}</a>
          </p>
        </div>
      </aside>
      </div>
    </main>
  );
}