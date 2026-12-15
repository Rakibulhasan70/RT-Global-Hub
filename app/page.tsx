import Link from "next/link";
import { HeroScene } from "@/components/hero-scene";
import { ServiceIcon } from "@/components/service-icon";
import { company, services } from "@/lib/site";

const facts = [
  { value: `${services.length} service lines`, label: "Staffing, business and facility support" },
  { value: "Lansdale, PA", label: `Pennsylvania company, ${company.name}` },
  { value: "Short or long term", label: "Single shifts, seasonal peaks, ongoing roles" },
  { value: "Mon–Fri, 9–6 ET", label: `Call ${company.phoneDisplay}` },
];

const steps = [
  { title: "Send a job order", desc: "Tell us the role, number of workers, schedule and location online or by phone." },
  { title: "We find the right people", desc: "We review candidates against your requirements and confirm their availability." },
  { title: "Your team starts", desc: "Workers arrive on the agreed date, ready for the assignment you described." },
  { title: "We follow up", desc: "We check in with you and the workers, and adjust if your needs change." },
];

const industries = [
  "Corporate offices",
  "Warehousing and distribution",
  "Logistics and delivery",
  "Retail and e-commerce",
  "Property and facilities",
  "Small businesses",
];

const btn = "inline-flex min-h-12 items-center justify-center rounded-lg px-6 text-[15px] font-semibold transition";
const btnDark = `${btn} bg-neutral-950 text-white hover:bg-neutral-800`;
const btnGhost = `${btn} border-2 border-neutral-950 hover:bg-neutral-950 hover:text-white`;
const btnAccent = `${btn} bg-orange-700 text-white hover:bg-orange-800`;

export default function Home() {
  return (
    <main>
      {/* Hero */}
      <section>
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-[1.05fr_1fr] md:py-24">
          <div>
            <p className="text-[15px] font-semibold text-orange-700">
              Staffing and business support for growing companies
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-[1.08] tracking-tight md:text-[54px]">
              The right people for your business, when you need them.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-neutral-600">
              {company.name} supplies office staff, warehouse and logistics workers, virtual assistants, IT support,
              cleaning crews and maintenance help, for one shift or the long term.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/clients/request-staff" className={btnDark}>
                Request Staff
              </Link>
              <Link href="/jobs" className={btnGhost}>
                Find a Job
              </Link>
            </div>
          </div>
          <HeroScene />
        </div>
        <div className="mx-auto max-w-6xl px-6 pb-12">
          <div className="grid grid-cols-2 border-t border-neutral-200 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.value} className="py-6 pr-5">
                <p className="font-heading text-xl font-bold md:text-2xl">{f.value}</p>
                <p className="mt-1 text-[15px] text-neutral-600">{f.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Two audiences */}
      <section className="border-y border-neutral-200 bg-neutral-50">
        <div className="mx-auto grid max-w-6xl gap-5 px-6 py-16 md:grid-cols-2 md:py-20">
          <div className="flex flex-col rounded-2xl border border-orange-200 bg-orange-50 p-8 md:p-10">
            <p className="text-[15px] font-semibold text-orange-700">For employers</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">Need to fill a role?</h2>
            <p className="mt-3 text-neutral-700">
              Send us a job order with the role, schedule and location. We match you with vetted workers and stay in
              touch after they start.
            </p>
            <ul className="mt-5 list-disc space-y-1.5 pl-5 text-neutral-700">
              <li>One worker or a full team</li>
              <li>Office, warehouse, remote and facility roles</li>
              <li>One contact from request to follow-up</li>
            </ul>
            <div className="mt-8">
              <Link href="/clients/request-staff" className={btnAccent}>
                Request Staff
              </Link>
            </div>
          </div>
          <div className="flex flex-col rounded-2xl border border-neutral-200 bg-white p-8 md:p-10">
            <p className="text-[15px] font-semibold text-orange-700">For job seekers</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight">Looking for work?</h2>
            <p className="mt-3 text-neutral-600">Create one profile, then apply to any open role with a click.</p>
            <ul className="mt-5 list-disc space-y-1.5 pl-5 text-neutral-600">
              <li>Warehouse, office, cleaning and remote jobs</li>
              <li>Pay and location listed on every job</li>
              <li>Apply online from any device</li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/jobs" className={btnDark}>
                View Open Positions
              </Link>
              <Link href="/candidates/signup" className={btnGhost}>
                Create Profile
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <h2 className="max-w-xl text-3xl font-bold tracking-tight md:text-4xl">
            Workforce and support services built around your operation
          </h2>
          <Link href="/services" className={btnGhost}>
            All services
          </Link>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s) => (
            <Link
              key={s.name}
              href="/services"
              className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-6 transition hover:border-neutral-950"
            >
              <ServiceIcon name={s.icon} />
              <span className="text-sm font-semibold text-orange-700">{s.category}</span>
              <h3 className="text-xl font-semibold">
                {s.name}
                {s.isNew && (
                  <span className="ml-2 rounded-full bg-orange-700 px-2.5 py-0.5 align-middle text-xs font-semibold text-white">
                    New
                  </span>
                )}
              </h3>
              <p className="text-[15px] leading-relaxed text-neutral-600">{s.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="border-y border-orange-100 bg-orange-50/60">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <h2 className="text-3xl font-bold tracking-tight md:text-4xl">How staffing with us works</h2>
            <p className="max-w-md text-neutral-600">A clear process from your first call to the first day on the job.</p>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-4">
            {steps.map((s, i) => (
              <div key={s.title} className={`border-t-[3px] pt-4 ${i === 0 ? "border-orange-700" : "border-neutral-950"}`}>
                <h3 className="text-xl font-semibold">{s.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-neutral-600">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24">
        <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Industries we support</h2>
        <p className="mt-4 max-w-2xl text-lg text-neutral-600">
          Our services fit businesses that need dependable people on site or remote help behind the scenes.
        </p>
        <div className="mt-8 flex flex-wrap gap-2.5">
          {industries.map((i) => (
            <span key={i} className="rounded-full border border-neutral-200 bg-white px-4 py-2.5 font-medium">
              {i}
            </span>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="border-t border-neutral-200 bg-neutral-50">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-6 px-6 py-16">
          <h2 className="max-w-lg text-3xl font-bold tracking-tight md:text-4xl">
            Let&apos;s talk about your staffing needs.
          </h2>
          <div className="flex flex-wrap gap-3">
            <Link href="/clients/request-staff" className={btnDark}>
              Request Staff
            </Link>
            <Link href="/contact" className={btnGhost}>
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
