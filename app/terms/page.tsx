import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of Use | RT Global Hub" };

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Use"
      sections={[
        {
          heading: "Using this site",
          body: "By using rtglobalhub.com you agree to these terms. Use the site only for lawful purposes and give accurate information in forms and profiles.",
        },
        {
          heading: "No guarantee of placement",
          body: "Submitting a job order or an application does not guarantee staff, an assignment or employment.",
        },
        {
          heading: "Accounts",
          body: "Keep your login details private. You're responsible for activity under your account.",
        },
        {
          heading: "Limitation of liability",
          body: `The site is provided "as is". To the extent the law allows, ${company.name} is not liable for losses from using it.`,
        },
        {
          heading: "Governing law",
          body: "These terms are governed by the laws of the Commonwealth of Pennsylvania.",
        },
      ]}
    />
  );
}
