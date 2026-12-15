import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Accessibility | RT Global Hub" };

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      sections={[
        {
          body: "We want everyone to be able to use rtglobalhub.com. The site is built to work with keyboards, screen readers and mobile devices.",
        },
        {
          body: `If anything on the site is hard to use, call ${company.phoneDisplay} and we'll help you directly.`,
        },
      ]}
    />
  );
}
