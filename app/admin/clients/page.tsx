import Link from "next/link";
import { redirect } from "next/navigation";
import { requireAdmin } from "@/lib/supabase/is-admin";
import { createClient } from "@/lib/supabase/server";

export default async function AdminClientsPage() {
  const admin = await requireAdmin();
  if (!admin) {
    redirect("/admin/login");
  }

  const supabase = await createClient();
  const { data: requests } = await supabase
    .from("client_requests")
    .select("*")
    .order("created_at", { ascending: false });

  return (
    <main className="mx-auto max-w-6xl px-6 py-16">
      <p className="text-sm font-semibold uppercase tracking-widest text-amber-700">
        Admin
      </p>
      <h1 className="mt-3 text-3xl font-bold tracking-tight">
        Client Requests
      </h1>

      <div className="mt-10 divide-y divide-neutral-200 border-t border-neutral-200">
        {requests?.length === 0 && (
          <p className="py-10 text-neutral-500">
            No client requests yet.
          </p>
        )}

        {requests?.map((r) => (
          <Link
            key={r.id}
            href={`/admin/clients/${r.id}`}
            className="flex items-center justify-between py-6 transition hover:bg-neutral-50"
          >
            <div>
              <h2 className="text-lg font-semibold">{r.company_name}</h2>
              <p className="mt-1 text-sm text-neutral-600">
                {r.first_name} {r.last_name} &middot;{" "}
                {new Date(r.created_at).toLocaleDateString()}
              </p>
            </div>
            <span className="px-2 py-0.5 text-xs font-medium bg-neutral-100 text-neutral-600">
              {r.status ?? "new"}
            </span>
          </Link>
        ))}
      </div>
    </main>
  );
}