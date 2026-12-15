import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { company } from "@/lib/site";

export const metadata: Metadata = { title: "Equal Employment Opportunity | RT Global Hub" };

export default function EeoPage() {
  return (
    <LegalPage
      title="Equal Employment Opportunity"
      sections={[
        {
          body: `${company.name} is an equal opportunity employer. We consider all applicants for employment and assignments without regard to race, color, religion, sex, sexual orientation, gender identity, national origin, age, disability, genetic information, veteran status or any other status protected by federal, state or local law.`,
        },
        {
          body: `If you need a reasonable accommodation to apply or to work, contact us at ${company.phoneDisplay}.`,
        },
      ]}
    />
  );
}
