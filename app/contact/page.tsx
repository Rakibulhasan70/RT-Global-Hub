import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "@/components/page-intro";
import { company } from "@/lib/site";
import { ContactForm } from "./contact-form";

export const metadata: Metadata = { title: "Contact Us | RT Global Hub" };

const items = [
  { label: "Phone", value: company.phoneDisplay, href: company.phoneHref },
  { label: "Email", value: company.email, href: `mailto:${company.email}` },
  { label: "Office", value: `${company.street}, ${company.cityStateZip}` },
  { label: "Hours", value: company.hoursLong },
];

export default function ContactPage() {
  return (
    <main>
      <PageIntro crumbs={[{ href: "/", label: "Home" }, { label: "Contact" }]} title="Let's talk.">
        Questions about our services or open roles? Send us a message. Businesses ready to hire can use the{" "}
        <Link href="/clients/request-staff" className="underline underline-offset-4 hover:text-orange-700">
          Request Staff form
        </Link>
        .
      </PageIntro>

      <section className="mx-auto grid max-w-6xl items-start gap-10 px-6 py-14 lg:grid-cols-[minmax(0,1.6fr)_minmax(0,1fr)]">
        <ContactForm />
        <div className="space-y-3">
          {items.map((item) => {
            const inner = (
              <>
                <p className="text-sm font-medium text-neutral-500">{item.label}</p>
                <p className="mt-1 break-words text-lg font-medium">{item.value}</p>
              </>
            );
            return item.href ? (
              <a key={item.label} href={item.href} className="block rounded-xl border border-neutral-200 p-5 transition hover:border-neutral-950">
                {inner}
              </a>
            ) : (
              <div key={item.label} className="rounded-xl border border-neutral-200 p-5">
                {inner}
              </div>
            );
          })}
        </div>
      </section>
    </main>
  );
}
