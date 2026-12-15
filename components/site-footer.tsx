import Image from "next/image";
import Link from "next/link";
import { company, services } from "@/lib/site";

const companyLinks = [
  { href: "/about", label: "About" },
  { href: "/clients/request-staff", label: "Request Staff" },
  { href: "/jobs", label: "Open Positions" },
  { href: "/candidates/login", label: "Job Seeker Log In" },
  { href: "/contact", label: "Contact" },
];

const legalLinks = [
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/eeo", label: "EEO Statement" },
  { href: "/accessibility", label: "Accessibility" },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-neutral-200 bg-neutral-50 text-[15px] text-neutral-600">
      <div className="mx-auto max-w-6xl px-6 pt-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Link href="/" className="flex items-center gap-3 text-neutral-950">
              <Image src="/logo.png" alt="" width={40} height={40} className="rounded-lg" />
              <span className="font-heading text-lg font-bold">RT Global Hub</span>
            </Link>
            <p className="mt-4 leading-relaxed">
              Staffing, workforce supply and business support services for growing companies.
            </p>
            <p className="mt-3">Equal Opportunity Employer</p>
          </div>
          <div>
            <p className="font-heading font-semibold text-neutral-950">Services</p>
            <ul className="mt-4 space-y-2.5">
              {services.map((s) => (
                <li key={s.name}>
                  <Link href="/services" className="hover:text-neutral-950">
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-heading font-semibold text-neutral-950">Company</p>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="hover:text-neutral-950">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="font-heading font-semibold text-neutral-950">Contact</p>
            <ul className="mt-4 space-y-2.5">
              <li>
                {company.street}
                <br />
                {company.cityStateZip}
              </li>
              <li>
                <a href={company.phoneHref} className="hover:text-neutral-950">
                  {company.phoneDisplay}
                </a>
              </li>
              <li>
                <a href={`mailto:${company.footerEmail}`} className="break-all hover:text-neutral-950">
                  {company.footerEmail}
                </a>
              </li>
              <li>{company.hours}</li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-wrap justify-between gap-x-6 gap-y-3 border-t border-neutral-200 py-6 text-sm">
          <span>© {new Date().getFullYear()} {company.name}. All rights reserved.</span>
          <nav aria-label="Legal" className="flex flex-wrap gap-x-5 gap-y-2">
            {legalLinks.map((l) => (
              <Link key={l.href} href={l.href} className="hover:text-neutral-950">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </footer>
  );
}
