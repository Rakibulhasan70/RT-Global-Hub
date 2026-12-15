import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { company } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us | RT Global Hub",
  description: "RT Global Hub LLC is a Pennsylvania staffing, workforce supply and business support company based in Lansdale, PA.",
};

const values = [
  {
    name: "Responsive",
    desc: "When a business needs staff or a person needs work, we move quickly and respond the same day.",
  },
  {
    name: "Straightforward",
    desc: "No confusing contracts or vague promises. Clients know what they get and what it costs.",
  },
  {
    name: "Hands-on",
    desc: "We're a small, focused team. Every client and candidate gets direct attention, not a call center.",
  },
];

export default function AboutPage() {
  return (
    <main>
      <PageIntro crumbs={[{ href: "/", label: "Home" }, { label: "About" }]} title="A staffing partner built to move at your speed.">
        {company.name} is a Pennsylvania staffing, workforce supply and business support company based in Lansdale, PA.
      </PageIntro>

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-16 md:grid-cols-2 md:py-20">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Who we are</h2>
          <p className="mt-4 leading-relaxed text-neutral-700">
            We work as a service provider and intermediary, supplying workers and services to businesses and
            organizations. Our work covers office staff, virtual assistance, IT services, warehouse labor, corporate
            and office cleaning, maintenance and repair support, general labor, administrative support and logistics
            support.
          </p>
          <p className="mt-4 leading-relaxed text-neutral-700">
            Clients come to us when they need reliable people quickly, without the time and cost of a long hiring
            process. Job seekers come to us for steady work that fits their skills.
          </p>
        </div>
        <div className="rounded-2xl border border-neutral-200 p-7">
          <h3 className="text-xl font-semibold">Company details</h3>
          <dl className="mt-4 grid grid-cols-[max-content_minmax(0,1fr)] gap-x-6 gap-y-3">
            <dt className="text-neutral-500">Legal name</dt>
            <dd className="font-medium">{company.name}</dd>
            <dt className="text-neutral-500">Owner</dt>
            <dd className="font-medium">{company.owner}</dd>
            <dt className="text-neutral-500">Address</dt>
            <dd className="font-medium">
              {company.street}
              <br />
              {company.cityStateZip}
            </dd>
            <dt className="text-neutral-500">Phone</dt>
            <dd className="font-medium">
              <a href={company.phoneHref} className="hover:text-orange-700">
                {company.phoneDisplay}
              </a>
            </dd>
            <dt className="text-neutral-500">Hours</dt>
            <dd className="font-medium">{company.hours}</dd>
          </dl>
        </div>
      </section>

      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <h2 className="text-3xl font-bold tracking-tight">What we believe</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.name}>
                <h3 className="text-xl font-semibold text-orange-700">{v.name}</h3>
                <p className="mt-2 leading-relaxed text-neutral-600">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-16">
        <h2 className="text-3xl font-bold tracking-tight">Ready to work with RT Global Hub?</h2>
        <div className="flex flex-wrap gap-3">
          <Link href="/clients/request-staff" className="inline-flex min-h-12 items-center rounded-lg bg-neutral-950 px-6 text-[15px] font-semibold text-white hover:bg-neutral-800">
            Request Staff
          </Link>
          <Link href="/jobs" className="inline-flex min-h-12 items-center rounded-lg border-2 border-neutral-950 px-6 text-[15px] font-semibold hover:bg-neutral-950 hover:text-white">
            Find a Job
          </Link>
        </div>
      </section>
    </main>
  );
}
