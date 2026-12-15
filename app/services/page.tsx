import type { Metadata } from "next";
import Link from "next/link";
import { ServiceIcon } from "@/components/service-icon";
import { serviceCategories, services } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services | RT Global Hub",
  description:
    "Office staffing, warehouse labor, logistics support, general labor, administrative support, virtual assistance, IT services, office cleaning and maintenance support.",
};

export default function ServicesPage() {
  return (
    <main>
      <section className="border-b border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="text-sm text-neutral-500">
            <Link href="/" className="hover:text-neutral-950">Home</Link> / Services
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight md:text-5xl">Our services</h1>
          <p className="mt-5 max-w-2xl text-lg text-neutral-600">
            Staffing, workforce supply and business support from one provider. Pick a service, or tell us what
            you&apos;re trying to solve and we&apos;ll recommend the right fit.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-16 md:py-20">
        {serviceCategories.map((cat) => (
          <div key={cat} className="mb-14 last:mb-0">
            <h2 className="border-b border-neutral-200 pb-3 text-2xl font-bold">{cat}</h2>
            {services
              .filter((s) => s.category === cat)
              .map((s) => (
                <div
                  key={s.name}
                  className="grid grid-cols-[auto_minmax(0,1fr)] items-start gap-5 border-b border-neutral-200 py-6 last:border-b-0 md:grid-cols-[auto_minmax(0,1fr)_auto]"
                >
                  <ServiceIcon name={s.icon} />
                  <div>
                    <h3 className="text-xl font-semibold">
                      {s.name}
                      {s.isNew && (
                        <span className="ml-2 rounded-full bg-orange-700 px-2.5 py-0.5 align-middle text-xs font-semibold text-white">
                          New
                        </span>
                      )}
                    </h3>
                    <p className="mt-1.5 text-neutral-600">{s.desc}</p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {s.roles.map((r) => (
                        <li key={r} className="rounded-md bg-neutral-100 px-2.5 py-1 text-sm">
                          {r}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Link
                    href="/clients/request-staff"
                    className="col-start-2 inline-flex min-h-11 items-center justify-self-start rounded-lg border-2 border-neutral-950 px-5 text-sm font-semibold transition hover:bg-neutral-950 hover:text-white md:col-start-auto"
                  >
                    Request
                  </Link>
                </div>
              ))}
          </div>
        ))}
      </section>

      <section className="border-t border-orange-100 bg-orange-50/60">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-16">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Not sure which service fits?</h2>
            <p className="mt-2 text-neutral-600">Describe the work and we&apos;ll suggest the right mix of people.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/clients/request-staff"
              className="inline-flex min-h-12 items-center rounded-lg bg-orange-700 px-6 text-[15px] font-semibold text-white hover:bg-orange-800"
            >
              Request Staff
            </Link>
            <Link
              href="/contact"
              className="inline-flex min-h-12 items-center rounded-lg border-2 border-neutral-950 px-6 text-[15px] font-semibold hover:bg-neutral-950 hover:text-white"
            >
              Ask a Question
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
