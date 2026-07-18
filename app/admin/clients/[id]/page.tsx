import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/is-admin";
import { createClient } from "@/lib/supabase/server";

export default async function ClientRequestDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const { id } = await params;
  const supabase = await createClient();

  const { data: r } = await supabase
    .from("client_requests")
    .select("*")
    .eq("id", id)
    .single();

  if (!r) {
    return (
      <main className="mx-auto max-w-3xl px-6 py-16">
        <p className="text-neutral-600">Request not found.</p>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-3xl px-6 py-16">
      <Link href="/admin/clients" className="text-sm font-medium text-neutral-500 hover:text-neutral-950">
        &larr; Back
      </Link>

      <p className="mt-6 text-sm font-semibold uppercase tracking-widest text-amber-700">
        Client Request
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        {r.company_name}
      </h1>

      <div className="mt-10 grid gap-10 sm:grid-cols-2">
        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Contact Information
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-neutral-500">Contact Name</dt>
              <dd className="font-medium">{r.first_name} {r.last_name}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Email</dt>
              <dd className="font-medium">{r.email}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Phone</dt>
              <dd className="font-medium">{r.phone}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Company Address</dt>
              <dd className="font-medium">
                {r.address}
                {r.city ? `, ${r.city}` : ""}
                {r.state ? `, ${r.state}` : ""} {r.zip ?? ""}
              </dd>
            </div>
            <div>
              <dt className="text-neutral-500">Purchase Order Number</dt>
              <dd className="font-medium">{r.purchase_order_number || "-"}</dd>
            </div>
          </dl>
        </div>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Job Order Requirements
          </h2>
          <dl className="mt-4 space-y-3 text-sm">
            <div>
              <dt className="text-neutral-500">Title / Position</dt>
              <dd className="font-medium">{r.title_position || "-"}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Number of Employees</dt>
              <dd className="font-medium">{r.number_employees || "-"}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Start Date</dt>
              <dd className="font-medium">{r.start_date || "-"}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Days / Hours</dt>
              <dd className="font-medium">{r.days_hours || "-"}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Expected Length</dt>
              <dd className="font-medium">{r.expected_length || "-"}</dd>
            </div>
            <div>
              <dt className="text-neutral-500">Department</dt>
              <dd className="font-medium">{r.department || "-"}</dd>
            </div>
          </dl>
        </div>
      </div>

      {r.job_description && (
        <div className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Job Description
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-700">
            {r.job_description}
          </p>
        </div>
      )}

      {r.location_address && (
        <div className="mt-10">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-neutral-500">
            Location of Assignment
          </h2>
          <p className="mt-3 text-sm text-neutral-700">
            {r.location_address}
            {r.location_city ? `, ${r.location_city}` : ""}
            {r.location_state ? `, ${r.location_state}` : ""}{" "}
            {r.location_zip ?? ""}
          </p>
        </div>
      )}
    </main>
  );
}