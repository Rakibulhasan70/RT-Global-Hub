import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="mx-auto flex max-w-7xl">
      <aside className="sticky top-[73px] h-[calc(100vh-73px)] w-56 shrink-0 border-r border-neutral-200 px-4 py-10">
        <p className="px-3 text-xs font-semibold uppercase tracking-widest text-neutral-400">
          Admin Panel
        </p>
        <nav className="mt-4 space-y-1">
          <Link href="/admin" className="block px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
            Dashboard
          </Link>
          <Link href="/admin/jobs" className="block px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
            Jobs
          </Link>
          <Link href="/admin/candidates" className="block px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
            Candidates
          </Link>
          <Link href="/admin/clients" className="block px-3 py-2 text-sm font-medium text-neutral-700 hover:bg-neutral-100">
            Clients
          </Link>
        </nav>
      </aside>
      <div className="min-w-0 flex-1">{children}</div>
    </div>
  );
}