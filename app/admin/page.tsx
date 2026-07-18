import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/is-admin";
import { createClient } from "@/lib/supabase/server";

export default async function AdminDashboard() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const supabase = await createClient();

  const { count: jobsCount } = await supabase
    .from("jobs")
    .select("*", { count: "exact", head: true });

  const { count: applicationsCount } = await supabase
    .from("applications")
    .select("*", { count: "exact", head: true });

  const { count: clientRequestsCount } = await supabase
    .from("client_requests")
    .select("*", { count: "exact", head: true });

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
        Admin
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">Dashboard</h1>

      <div className="mt-10 grid gap-6 sm:grid-cols-3">
        <Link
          href="/admin/jobs"
          className="border border-neutral-200 p-6 transition hover:border-neutral-950"
        >
          <p className="text-3xl font-bold">{jobsCount ?? 0}</p>
          <p className="mt-1 text-sm text-neutral-600">Job Postings</p>
        </Link>
        <Link
          href="/admin/applications"
          className="border border-neutral-200 p-6 transition hover:border-neutral-950"
        >
          <p className="text-3xl font-bold">{applicationsCount ?? 0}</p>
          <p className="mt-1 text-sm text-neutral-600">Applications</p>
        </Link>
        <Link
          href="/admin/clients"
          className="border border-neutral-200 p-6 transition hover:border-neutral-950"
        >
          <p className="text-3xl font-bold">{clientRequestsCount ?? 0}</p>
          <p className="mt-1 text-sm text-neutral-600">Client Requests</p>
        </Link>
      </div>
    </main>
  );
}