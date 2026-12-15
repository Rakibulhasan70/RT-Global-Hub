import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Privacy Policy | RT Global Hub" };

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      intro={`${company.name} ("we", "us") respects your privacy. This policy explains what information we collect through rtglobalhub.com and how we use it.`}
      sections={[
        {
          heading: "Information we collect",
          body: "Contact details you send through our forms (name, email, phone, company and address); job order details from businesses; profile and application details from job seekers; and basic technical data such as browser type and pages visited.",
        },
        {
          heading: "How we use it",
          body: "To respond to requests, match workers with assignments, process applications, communicate with you about our services, and keep the site secure and working.",
        },
        {
          heading: "When we share it",
          body: "With client businesses when we present a candidate for an assignment, with service providers that host and run our website, and when the law requires it. We do not sell your personal information.",
        },
        {
          heading: "Your choices",
          body: "You can ask us to update or delete your information at any time by contacting us.",
        },
        {
          heading: "Contact",
          body: `${company.name}, ${company.street}, ${company.cityStateZip} · ${company.phoneDisplay}`,
        },
      ]}
    />
  );
}
